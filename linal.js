export class Linal {
    static add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
    static sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
    static dot = (a, b) => [a[0] * b[0] + a[1] * b[1] + a[2] * b[2]]
    static cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    static norm = (a) => {
        const n = 1 / Math.sqrt(a[0] ** 2 + a[1] ** 2 + a[2] ** 2)
        return [a[0] * n, a[1] * n, a[2] * n]
    }
    static rotMatX = (ra) => [
        [1, 0, 0], 
        [0, Math.cos(ra), -Math.sin(ra)],
        [0, Math.sin(ra), Math.cos(ra)]
    ]
    static rotMatY = (ra) => [
        [Math.cos(ra), 0, Math.sin(ra)], 
        [0, 1, 0],
        [-Math.sin(ra), 0, Math.cos(ra)]
    ]
    static rotMatZ = (ra) => [
        [Math.cos(ra), -Math.sin(ra), 0], 
        [Math.sin(ra), Math.cos(ra), 0],
        [0, 0, 1]
    ]
    static rotMatAxis = (ra, a) => [
        [(1-Math.cos(ra))*(a[0]**2)+Math.cos(ra),(1-Math.cos(ra))*a[0]*a[1]-a[2]*Math.sin(ra),(1-Math.cos(ra))*a[0]*a[2]+a[1]*Math.sin(ra)],
        [(1-Math.cos(ra))*a[0]*a[1]+a[2]*Math.sin(ra),(1-Math.cos(ra))*(a[1]**2)+Math.cos(ra),(1-Math.cos(ra))*a[1]*a[2]-a[0]*Math.sin(ra)],
        [(1-Math.cos(ra))*a[0]*a[2]-a[1]*Math.sin(ra),(1-Math.cos(ra))*a[1]*a[2]+a[0]*Math.sin(ra),(1-Math.cos(ra))*(a[2]**2)+Math.cos(ra)]
    ]
    static multMat = (mats, v) => {
        for (let i = 0; i < mats.length; i++) {
            v = [
                v[0] * mats[i][0][0] + v[1] * mats[i][0][1] + v[2] * mats[i][0][2],
                v[0] * mats[i][1][0] + v[1] * mats[i][1][1] + v[2] * mats[i][1][2],
                v[0] * mats[i][2][0] + v[1] * mats[i][2][1] + v[2] * mats[i][2][2]
            ]
        }
        return v
    }
}