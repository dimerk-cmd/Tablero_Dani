// Motor chico.  gcc -O3 -march=native -ffast-math -shared -fPIC -o motor.so motor.c -lm
#include <stdint.h>
#include <math.h>
#include <string.h>
typedef float v4 __attribute__((vector_size(16)));
static inline float minf(float a,float b){return a<b?a:b;} static inline float maxf(float a,float b){return a>b?a:b;}
static inline v4 ld(const float*p){ v4 r; memcpy(&r,p,16); return r; }
static inline void catmull(float f,float*w){ float f2=f*f,f3=f2*f; w[0]=-.5f*f+f2-.5f*f3; w[1]=1.f-2.5f*f2+1.5f*f3; w[2]=.5f*f+2.f*f2-1.5f*f3; w[3]=-.5f*f2+.5f*f3; }

// Dibuja una malla con textura RGBA (premultiplicada) sobre dst RGBA float (premultiplicado)
void pinta(float*dst,int W,int H,const float*tex,int tw,int th,const float*vx,const float*vy,const float*vu,const float*vv,const int32_t*tri,int nt,float op){
  for(int t=0;t<nt;t++){
    int a=tri[3*t],b=tri[3*t+1],c=tri[3*t+2];
    float x0=vx[a],y0=vy[a],x1=vx[b],y1=vy[b],x2=vx[c],y2=vy[c];
    float ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0); if(fabsf(ar)<1e-6f) continue;
    if(ar<0){ int q=b;b=c;c=q; float s=x1;x1=x2;x2=s; s=y1;y1=y2;y2=s; ar=-ar; }
    int xa=(int)floorf(minf(x0,minf(x1,x2))),xb=(int)ceilf(maxf(x0,maxf(x1,x2))),ya=(int)floorf(minf(y0,minf(y1,y2))),yb=(int)ceilf(maxf(y0,maxf(y1,y2)));
    if(xa<0)xa=0; if(ya<0)ya=0; if(xb>W-1)xb=W-1; if(yb>H-1)yb=H-1; if(xa>xb||ya>yb) continue;
    float iv=1.f/ar, e0x=x2-x1,e0y=y2-y1,e1x=x0-x2,e1y=y0-y2,e2x=x1-x0,e2y=y1-y0;
    float ee=-2e-4f*ar;
    for(int y=ya;y<=yb;y++){ float py=y+.5f; float*d=dst+4*((size_t)y*W+xa);
      for(int x=xa;x<=xb;x++,d+=4){ float px=x+.5f;
        float w0=e0x*(py-y1)-e0y*(px-x1),w1=e1x*(py-y2)-e1y*(px-x2),w2=e2x*(py-y0)-e2y*(px-x0);
        if(w0<ee||w1<ee||w2<ee) continue;
        w0*=iv;w1*=iv;w2*=iv;
        float u=w0*vu[a]+w1*vu[b]+w2*vu[c]-.5f,v=w0*vv[a]+w1*vv[b]+w2*vv[c]-.5f;
        int i=(int)floorf(u),j=(int)floorf(v); if(i<1||j<1||i>=tw-2||j>=th-2) continue;
        const float*p=tex+4*((size_t)(j-1)*tw+i-1); int s4=4*tw;
        if(p[s4+7]+p[s4+11]+p[2*s4+7]+p[2*s4+11]<.004f) continue;
        float wu[4],wv[4]; catmull(u-i,wu); catmull(v-j,wv);
        v4 r={0,0,0,0};
        for(int k=0;k<4;k++){ const float*q=p+k*s4; r+=(ld(q)*wu[0]+ld(q+4)*wu[1]+ld(q+8)*wu[2]+ld(q+12)*wu[3])*wv[k]; }
        r*=op; float al=r[3]; if(al<.003f) continue; if(al>1.f) al=1.f;
        for(int k=0;k<3;k++){ float z=r[k]; if(z<0)z=0; if(z>255.f*al)z=255.f*al; d[k]=z+d[k]*(1.f-al); }
        d[3]=al+d[3]*(1.f-al);
      } } } }

static inline float hombro(float v){ return v<205.f? v : 205.f+50.f*(1.f-expf(-(v-205.f)/50.f)); }
// salida = (dibujo*luzObjetos + papel*(1-a)*luzPapel) + halo.  Luces a 1/4 de resolucion, RGBx
void combinar(const float*capa,const float*Lp,const float*Lo,const float*halo,int W,int H,int qw,int qh,const float*papel,const float*ruido,uint8_t*out){
  float sx=(float)qw/W,sy=(float)qh/H;
  for(int y=0;y<H;y++){ float fy=(y+.5f)*sy-.5f; int j=(int)floorf(fy); fy-=j; int j1=j+1; if(j<0)j=0; if(j1<0)j1=0; if(j>qh-1)j=qh-1; if(j1>qh-1)j1=qh-1;
    size_t A=4*(size_t)j*qw,B=4*(size_t)j1*qw; const float*c=capa+4*(size_t)y*W,*pp=papel+(size_t)y*W,*n=ruido+(y&127)*128; uint8_t*o=out+3*(size_t)y*W;
    for(int x=0;x<W;x++,c+=4,o+=3){ float fx=(x+.5f)*sx-.5f; int i=(int)floorf(fx); fx-=i; int i1=i+1; if(i<0)i=0; if(i1<0)i1=0; if(i>qw-1)i=qw-1; if(i1>qw-1)i1=qw-1;
      float w00=(1-fx)*(1-fy),w10=fx*(1-fy),w01=(1-fx)*fy,w11=fx*fy; int p=4*i,q=4*i1;
      #define BI(M) (ld(M+A+p)*w00+ld(M+A+q)*w10+ld(M+B+p)*w01+ld(M+B+q)*w11)
      v4 lo=BI(Lo),ha=BI(halo); float a=c[3]; v4 r=ld(c)*lo+ha;
      if(a<.999f){ v4 lp=BI(Lp); r+=lp*(pp[x]*(1.f-a)); }
      for(int k=0;k<3;k++){ float z=hombro(r[k])+n[(x+k*37)&127]; o[k]=(uint8_t)(z<0?0:z>255?255:z); }
    } } }
// copos que caen por detras del dibujo.  f: x,y,radio,alfa
void nieve(uint8_t*out,const float*capa,int W,int H,const float*f,int n,const float*col){
  for(int i=0;i<n;i++){ float cx=f[4*i],cy=f[4*i+1],r=f[4*i+2],al=f[4*i+3]; int R=(int)ceilf(r*2.2f);
    int xa=(int)cx-R,xb=(int)cx+R+1,ya=(int)cy-R,yb=(int)cy+R+1; if(xa<0)xa=0; if(ya<0)ya=0; if(xb>W-1)xb=W-1; if(yb>H-1)yb=H-1;
    for(int y=ya;y<=yb;y++) for(int x=xa;x<=xb;x++){ float dx=x+.5f-cx,dy=y+.5f-cy; float g=al*expf(-(dx*dx+dy*dy)/(r*r))*(1.f-capa[4*((size_t)y*W+x)+3]); if(g<.004f) continue;
      uint8_t*o=out+3*((size_t)y*W+x); for(int k=0;k<3;k++) o[k]=(uint8_t)(o[k]*(1.f-g)+col[k]*g+.5f); } } }
