#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 st = gl_FragCoord.xy/u_resolution;

    float y = smoothstep(1.0, 0.0, st.y);

	gl_FragColor = vec4(y + 0.2 * sin(u_time),(y/2.0) * sin(u_time),0,1);
}
