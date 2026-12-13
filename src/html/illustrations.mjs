// Line art is drawn behind the moving prop, in a 300 x 200 coordinate space.
// Each second path is also the route followed by the moving glint.
const diagrams = {
    emso: [
        'M27 44V26H67M233 26H273V44M27 156V174H67M233 174H273V156 M42 43V157H258V43Z',
        'M12 100H288'
    ],
    vat: [
        'M38 138L86 52M28 66a14 14 0 1 1 28 0a14 14 0 1 1 -28 0 M68 128a14 14 0 1 1 28 0a14 14 0 1 1 -28 0 M226 55H279M252 28V82M230 129H280M230 150H280',
        'M20 171Q170 130 281 22'
    ],
    jwt: [
        'M150 -28L270 20V75Q270 176 150 232Q30 176 30 75V20Z M150 4L244 39V75Q244 159 150 204Q56 159 56 75V39Z',
        'M150 -14L257 30V75Q257 167 150 218Q43 167 43 75V30Z'
    ],
    json: [
        'M145 17H62V60H18M66 107H38V77H-10M102 143H56V170H12 M172 179H239V131H308 M189 72H259V26H312 M185 107H280V75H312',
        'M-12 122H22V144H73V54H234V98H265V170H312'
    ],
    qif: [
        'M0 50H300 M0 100H300 M0 150H300 M50 0V200 M100 0V200 M150 0V200 M200 0V200 M250 0V200 M0 160L48 93L77 121L160 65L204 103L269 23L312 55',
        'M-20 177L46 118L80 140L159 83L214 149L263 59L330 94'
    ],
    pdf: [
        'M95 -14L295 70L222 235L22 151Z M64 -6L281 42L242 214L24 166Z M46 6H252V187H46Z',
        'M49 32L244 -9L284 168L88 211Z'
    ],
    xml: [
        'M51 47L-2 100L51 153 M91 47L38 100L91 153 M249 47L302 100L249 153 M209 47L262 100L209 153',
        'M71 47L18 100L71 153 M229 47L282 100L229 153'
    ],
    'jwt-generator': [
        'M150 -25a125 125 0 1 1 -.01 0 M150 4a96 96 0 1 1 -.01 0 M0 100H53 M247 100H300',
        'M150 -11a111 111 0 1 1 -.01 0Z'
    ],
    'image-resizer': [
        'M22 117V170H79M221 30H278V83 M22 52V30H55 M247 170H278V143 M102 30V170M198 30V170 M22 73H278M22 127H278',
        'M22 30H278V170H22Z'
    ]
};

export function backdrop(id) {
    const [outline, route] = diagrams[id];
    return `<span class="orbit" aria-hidden="true">
        <svg class="diagram" viewBox="0 0 300 200">
            <path d="${outline}"/>
            <path class="tracer" d="${route}" pathLength="100"/>
        </svg><i></i><i></i><i></i>
    </span>`;
}
