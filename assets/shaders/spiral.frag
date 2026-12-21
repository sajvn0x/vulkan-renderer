#version 450 core

layout (location = 0) out vec4 out_color;

layout(set = 0, binding = 0, std140) uniform SceneData {
    vec2 resolution;
    float time;
} scene_data;

void main() {
    vec2 i = gl_FragCoord.xy;

    i += i - scene_data.resolution - vec2(0.01);

    float r = length(i) / scene_data.resolution.y;

    out_color = smoothstep(0.12, 0.24, r) *
        vec4(
            0.5 + 0.5 * cos(
                scene_data.time
                + 3.0 * atan(i.x, i.y)
                + 2.0 / r
                + vec3(0.0, 2.0, 4.0)
            ),
            0.2
        );
}
