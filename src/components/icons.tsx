import type { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {}

export const ReactIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" {...props}>
    <circle cx="0" cy="0" r="2.05" />
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const JavaScriptIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" {...props}>
    <path d="M0,0h32v32H0V0z" fill="#f7df1e" />
    <path d="M21.5,23.3h-3.4l-1.5-2.2c-0.8,0.7-1.7,1-2.8,1c-1.6,0-2.8-0.6-3.8-1.8c-0.9-1.2-1.4-2.8-1.4-4.7c0-2.1,0.5-3.8,1.6-5.2c1.1-1.3,2.6-2,4.5-2c1.3,0,2.4,0.3,3.3,1l-1.3,2.4c-0.6-0.4-1.2-0.6-1.9-0.6c-1,0-1.8,0.3-2.4,1c-0.6,0.7-0.9,1.7-0.9,3c0,1.5,0.3,2.6,0.8,3.3c0.6,0.7,1.3,1.1,2.3,1.1c1.1,0,2-0.4,2.8-1.3l1.5,2.1C23.2,22.8,22.4,23.3,21.5,23.3z"/>
  </svg>
);

export const HtmlIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" fill="#e34f26"/>
    <path d="M12 21.05l6.545-1.84L20.03 4H5.438l1.453 15.21z" fill="#f16529"/>
    <path d="M12 9v4h3.5l-.5 4.5-3 1-3-1-.2-2H8l.3 4 3.7 1.5 3.7-1.5.7-8H12z" fill="#fff"/>
  </svg>
);

export const CssIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" fill="#1572b6"/>
    <path d="M12 21.05l6.545-1.84L20.03 4H5.438l1.453 15.21z" fill="#33a9dc"/>
    <path d="M12 9v4h3.5l-.5 4.5-3 1v-9.5h6.5l-.25 3H12z" fill="#fff"/>
  </svg>
);

export const FirebaseIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4.33 21.32l9.09-18.64a.5.5 0 01.88 0l2.37 4.87-7.1 7.1-5.24 6.67z" fill="#ffca28"/>
    <path d="M5.35 20.37l7.15-13.8-3.3-3.2-9.45 14.36 5.6 2.64z" fill="#f57c00"/>
    <path d="M18.39 18.72L12.51 3.5 6.27 16.03l12.12 2.69z" fill="#ffa000"/>
  </svg>
);

export const GitIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.5 10.6c-.2-.2-.5-.3-.7-.3h-3.4c.1-1.3-.3-2.6-1.2-3.6-1.5-1.5-3.8-1.7-5.5-.6L9.6 3.1c-.3-.1-.6-.1-.9 0L4.3 5.5c-.3.2-.4.5-.4.8v3.4c0 .3.1.6.3.8l3.1 3.1c.1.1.2.2.4.2h.1l-1.1 1.1c-.6.6-.9 1.4-1.1 2.2H2.2c-.6 0-1 .4-1 1s.4 1 1 1h3.3c.3 1.2 1 2.3 2.1 3.1 1.6 1.3 3.9 1.3 5.5 0 1.9-1.5 2.3-3.8 1-5.1l1.1-1.1v.1c.1 0 .2.1.4.1l3.1 3.1c.2.2.5.3.8.3h3.4c.3 0 .6-.1.8-.4l2.4-4.3c.2-.3.2-.7 0-1l-3-3zm-5 4.9c-.9.7-2.1.7-3.1 0-.7-.5-1-1.3-1.1-2.1h5.3c-.3.8-.7 1.5-1.1 2.1zM17.4 8.5c.5.7.4 1.7-.3 2.2-.5.3-1.1.4-1.7.3l-5.6-5.6c.1-.6.2-1.2.5-1.7.7-.7 1.7-.8 2.5-.3l4.6 4.6z" fill="#f05033"/>
  </svg>
);

export const TailwindIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.001,4.8c-3.039,0-5.5,2.46-5.5,5.5s2.461,5.5,5.5,5.5s5.5-2.46,5.5-5.5S15.04,4.8,12.001,4.8z M12.001,14.3c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S14.207,14.3,12.001,14.3z" fill="#38b2ac"/>
    <path d="M6.501,12.3c-3.039,0-5.5,2.46-5.5,5.5s2.461,5.5,5.5,5.5s5.5-2.46,5.5-5.5S9.54,12.3,6.501,12.3z M6.501,21.8c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S8.707,21.8,6.501,21.8z" fill="#38b2ac"/>
  </svg>
);

export const FlutterIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.67,2.37,5.1,10.94a.5.5,0,0,0,0,.7L12.33,19a.5.5,0,0,0,.85-.35V13.26l-3.32,3.32a.5.5,0,0,1-.71,0L3.21,10.64a.5.5,0,0,1,0-.71L8.5,4.64a.5.5,0,0,1,.71,0l1.14,1.14,3.32-3.32A.5.5,0,0,0,13.67,2.37Z" fill="#027DFD"/>
    <path d="M12.41,11.65,9.09,8.33a.5.5,0,0,0-.71,0L3.21,13.5a.5.5,0,0,0,0,.71l5.88,5.88a.5.5,0,0,0,.71,0l8.57-8.57a.5.5,0,0,0,0-.71l-2-2a.5.5,0,0,0-.71,0L14.48,9.5l-2.07,2.15Z" fill="#40C4FF"/>
  </svg>
);
