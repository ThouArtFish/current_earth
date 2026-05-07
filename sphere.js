import { Linal as la } from "./linal.js"

export function setupSphere(vert, horiz, l=1) {
    let verts = [[0, l, 0], [0, -l, 0]]
    let frags = []
    let normals = []
    for (let h = 0; h < horiz; h++) {
        let rot_axis = la.multMat([la.rotMatY((Math.PI * 2 * h) / horiz)], [1, 0, 0])
        for (let v = 1; v < vert; v++) {
            verts.push(la.multMat([la.rotMatAxis((Math.PI * v) / vert, rot_axis)], [0, l, 0]))
        }
        if (h < horiz - 1) {
            frags.push([0, (vert - 1) * h + 2, (vert - 1) * (h + 1) + 2])
            frags.push([(vert - 1) * h + vert, 1, (vert - 1) * (h + 1) + vert])
            for (let i = (vert - 1) * h + 2; i < (vert - 1) * h + vert; i++) {
                frags.push([i, i + 1, i + vert, i + vert - 1])
            }
        } else {
            frags.push([0, (vert - 1) * h + 2, 2])
            frags.push([(vert - 1) * h + vert, 1, vert])
            let x = 3
            for (let i = (vert - 1) * h + 2; i < (vert - 1) * h + vert; i++) {
                frags.push([i, i + 1, x, x - 1])
                x++
            }
        }
    }
    for (let f = 0; f < frags.length; f++) {
        normals.push(la.norm(la.cross(la.sub(verts[frags[f][0]], verts[frags[f][1]]), la.sub(verts[frags[f][0]], verts[frags[f][2]]))))
    }
    return {v: verts, f: frags, n: normals}
}