// A score is a list of attacks in milliseconds, relative to a gesture or animation.
// Pure notes sustain the tune while short, more complex voices give the props weight.
function voice(kind, attack = 3) {
    return (at, hz, ms, level, to = hz, rise = attack) => ({ kind, at, hz, ms, level, to, rise });
}

const note = voice('note', 5);
const pluck = voice('pluck', 2);
const bell = voice('bell', 2);
const wood = voice('wood', 1);
const air = voice('air', 7);
const spring = voice('spring', 5);
const swirl = voice('swirl', 18);

function bubble(at, hz, level = .15) {
    return spring(at, hz, 96, level, hz * 2.45, 12);
}

function foot(at, hz = 175, level = .17) {
    return [wood(at, hz, 108, level, hz * .54), air(at, 820, 85, level * .78)];
}

function rustle(at, level = .24) {
    return [air(at, 1760, 144, level, 4400, 44), air(at + 48, 4800, 86, level * .56, 1750, 14)];
}

// The shared swell under the filters tracks the expanding 820 ms halo.
const bloom = [
    swirl(20, 310, 552, .053, 935, 210), air(115, 620, 560, .14, 3460, 310),
    bell(310, 1319, 350, .066), bell(388, 1976, 336, .042)
];

// The rim closes at 555 ms. Put the prop's accent inside the narrowing ring,
// then let the same two bells mark a completed action across all nine tools.
const collect = [
    swirl(0, 1304, 355, .058, 495, 127), air(17, 2830, 283, .12, 470, 115),
    bell(276, 987.77, 369, .12), bell(312, 1480, 328, .066)
];

export const cues = {
    // Match the corresponding prop keyframes, including the second landing of the pig.
    emso: [
        note(0, 270, 162, .115, 202), note(132, 640, 275, .115, 824), note(277, 960, 270, .085),
        ...foot(16), pluck(118, 327, 315, .15, 455), bell(287, 1620, 256, .044)
    ],
    vat: [
        note(0, 880, 178, .096), note(126, 1175, 192, .086), note(261, 1760, 288, .078),
        wood(0, 462, 82, .15), wood(115, 580, 89, .125), wood(240, 655, 64, .117),
        bell(128, 2349, 168, .053), bell(263, 880, 342, .075)
    ],
    jwt: [
        note(0, 430, 125, .12, 327), note(132, 210, 146, .16, 116), note(293, 860, 222, .082),
        air(65, 1560, 185, .2, 3200, 94), ...foot(260, 247, .18), wood(295, 1480, 42, .11),
        bell(307, 1720, 165, .043)
    ],
    json: [
        note(0, 523, 193, .1), note(88, 659, 180, .105), note(220, 784, 176, .094), note(347, 1047, 234, .094),
        wood(5, 262, 132, .15), wood(90, 330, 125, .14), wood(217, 392, 110, .13),
        wood(344, 524, 129, .13), air(145, 2820, 204, .124, 535, 117)
    ],
    qif: [
        note(50, 1320, 219, .083), note(349, 1760, 305, .076),
        spring(0, 231, 211, .17, 510, 36), bell(108, 660, 234, .08), ...foot(298, 181, .12),
        spring(342, 299, 203, .156, 722, 28), bell(421, 880, 283, .091), ...foot(651, 205, .135)
    ],
    pdf: [
        note(0, 340, 168, .088, 284), note(106, 440, 159, .072, 522), note(251, 554, 245, .075, 497),
        ...rustle(0), ...rustle(97, .2), ...rustle(237, .155), air(303, 1230, 243, .17, 560, 78)
    ],
    xml: [
        note(0, 988, 153, .093), note(129, 659, 200, .088, 545), note(356, 988, 200, .093, 1095),
        swirl(53, 360, 435, .11, 1380, 244), air(86, 800, 402, .25, 3850, 205), bell(496, 1976, 173, .063)
    ],
    'jwt-generator': [
        note(0, 392, 177, .1), note(147, 587, 163, .09), note(334, 784, 265, .112),
        wood(0, 1080, 46, .092), air(57, 2450, 189, .142, 510, 65),
        wood(166, 674, 62, .13), wood(204, 916, 58, .094), bell(337, 1568, 320, .075), bell(399, 2349, 242, .032)
    ],
    'image-resizer': [
        note(0, 698, 138, .089, 500), note(111, 1046, 173, .082, 779), note(345, 1397, 186, .07),
        spring(0, 420, 270, .133, 129, 23), air(136, 2660, 221, .17, 680, 122),
        wood(338, 1270, 46, .125), air(352, 4110, 58, .24), wood(412, 344, 68, .125)
    ],
    overview: [
        note(0, 659, 232, .102), note(125, 988, 263, .086),
        pluck(0, 330, 355, .153), bubble(154, 510, .093), bubble(235, 683, .065)
    ],
    land: [...foot(0, 187, .13), air(22, 1260, 124, .106, 540, 24), wood(49, 295, 71, .06)],

    'filter-all': [...bloom, ...[330,392,494,587,659,784,880,988,1319].map((hz, i) => pluck(60 + i * 42, hz, 184, .115)),
        bell(465, 1568, 316, .063)],
    'filter-generate': [...bloom, ...foot(0), spring(15, 182, 232, .157, 615, 45),
        pluck(122, 440, 248, .152), pluck(190, 659, 276, .118), pluck(255, 880, 258, .087), bubble(435, 577, .09)],
    'filter-code': [...bloom, air(0, 3600, 202, .32, 500, 48), swirl(0, 1290, 217, .111, 278),
        wood(188, 392, 107, .19), wood(253, 587, 95, .15), wood(318, 784, 110, .13), wood(445, 392, 196, .114)],
    'filter-files': [...bloom, ...rustle(0, .34), ...rustle(99), ...rustle(184),
        pluck(23, 784, 224, .12), pluck(118, 659, 223, .12), pluck(217, 494, 285, .129), ...foot(463, 213, .125)],
    cup: [
        note(0, 523, 252, .105), note(84, 659, 221, .094), note(168, 784, 224, .1),
        note(321, 1047, 373, .101), note(400, 1319, 382, .078),
        ...[262,330,392,523,659].map((hz, i) => pluck([0,84,168,321,400][i], hz, 333, .12)),
        ...[1568,2093,2637].map((hz, i) => bell(513 + i * 75, hz, 330, .057 - i * .009))
    ],
    sound: [note(0, 494, 162, .095), note(112, 740, 180, .082), note(331, 988, 257, .079),
        ...[247,370,494,740].map((hz, i) => pluck(111 * i, hz, 213, .128)), bubble(459, 622, .06)],
    pause: [wood(0, 526, 93, .123), wood(54, 263, 96, .14)],
    resume: [bubble(0, 308), bubble(88, 485, .118), bubble(147, 661, .08)],
    reel: [air(0, 472, 284, .213, 1345, 110), bubble(0, 227), bubble(99, 380, .12), bubble(224, 564, .09)],
    switcher: [spring(0, 194, 238, .16, 535, 40), ...[392,494,587,784,988].map((hz, i) => wood(65 + i * 55, hz, 144, .125))],
    install: [...rustle(0), pluck(0, 880, 195, .107), pluck(109, 659, 209, .123), pluck(234, 440, 294, .134), ...foot(438, 208, .084)],
    open: [bubble(0, 368, .14), pluck(68, 784, 200, .114)],
    close: [spring(0, 740, 146, .134, 241, 11), wood(95, 231, 96, .123)],
    swap: [wood(0, 515, 57, .146), wood(55, 696, 60, .12), wood(112, 881, 64, .1), bubble(224, 500, .117)],

    press: [wood(0, 315, 92, .17, 183), air(0, 2350, 44, .126)],
    'reward-emso': [...collect, pluck(78, 494, 220, .115), bell(170, 740, 225, .108), bell(398, 1976, 288, .045)],
    'reward-vat': [...collect, ...[740,988,1480,1976].map((hz, i) => bell(54 + i * 57, hz, 207, .08))],
    'reward-jwt': [...collect, wood(65, 940, 55, .107), ...foot(105, 232, .127), bubble(157, 375, .084)],
    'reward-json': [...collect, ...[1480,988,740,494].map((hz, i) => wood(50 + i * 53, hz, 126, .11))],
    'reward-qif': [...collect, spring(26, 206, 166, .11, 460), bell(122, 740, 275, .097), bell(206, 1480, 270, .067)],
    'reward-pdf': [...collect, ...rustle(37), ...rustle(102), pluck(183, 494, 224, .123)],
    'reward-xml': [...collect, swirl(21, 278, 262, .105, 1480, 107), bell(171, 740, 263, .07)],
    'reward-jwt-generator': [...collect, wood(60, 545, 74, .11), pluck(113, 370, 224, .123), pluck(151, 494, 255, .107)],
    'reward-image-resizer': [...collect, bubble(83, 494, .114), air(172, 3450, 52, .23), wood(218, 919, 47, .094)],
    error: [spring(0, 313, 158, .119, 207), wood(116, 188, 178, .164, 143), pluck(128, 234, 182, .086, 204)],
    copy: [...rustle(0, .27), wood(18, 660, 89, .149), ...rustle(83, .195), wood(114, 987, 164, .109)],
    clear: [swirl(0, 970, 238, .095, 182, 33), air(0, 3232, 247, .224, 481, 123), wood(191, 188, 103, .14)],
    download: [pluck(0, 988, 163, .107), pluck(78, 740, 185, .117), bell(171, 494, 286, .15), ...foot(175, 164, .1)],
    share: [pluck(0, 494, 168, .126), air(10, 620, 208, .18, 2360, 76), bell(116, 988, 255, .099)],
    choose: [...rustle(0, .23), spring(28, 271, 160, .11, 458, 12)],
    drop: [...rustle(0, .19), ...foot(78), bubble(152, 372, .104)],
    check: [wood(0, 481, 68, .142), bell(52, 1046, 192, .084)],
    uncheck: [wood(0, 578, 83, .115), wood(40, 327, 108, .134)],
    select: [wood(0, 494, 76, .105), pluck(36, 740, 130, .088)],
    left: [...rustle(0), spring(25, 620, 142, .116, 280)],
    right: [...rustle(0), spring(25, 284, 142, .116, 661)],
    rotate: [air(0, 720, 229, .21, 3360, 80), swirl(0, 250, 214, .102, 542, 46), wood(144, 690, 82, .13)],
    remove: [...rustle(0, .235), spring(0, 495, 115, .127, 163), ...foot(91, 210, .106)],
    shuffle: [wood(0, 421, 79, .141), wood(49, 793, 72, .12), wood(103, 585, 90, .12), bell(151, 1175, 147, .075)],
    hour: [wood(0, 921, 79, .13), wood(106, 691, 78, .115), bell(231, 1380, 232, .076)]
};
