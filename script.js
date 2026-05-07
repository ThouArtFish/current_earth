import { Linal as la } from "./linal.js"
import { setupSphere } from "./sphere.js"
import earthData from "./data.json" with {type: "json"}

const canvas = document.getElementById("display")
canvas.width = document.getElementById("main").clientWidth
canvas.height = window.innerHeight
const ctx = canvas.getContext("2d")
const lightPos = [0, 0.3, -1]
const dragFactor = 0.0005

var mouseDown = false
var mousePos = [0, 0]
var startPos = [0, 0]
var deltaPos = [0, 0]
var rotationAxis = [0, 1, 0]
var totalRad = 0
var gameVertices = []
var gameNormals = []

canvas.addEventListener("mousedown", (e) => {
    startPos = [e.clientX, e.clientY]
    mouseDown = true
})
canvas.addEventListener("mouseup", () => {
    deltaPos = [0, 0]
    totalRad = 0
    mouseDown = false
    sphere.v = gameVertices
    sphere.n = gameNormals
})
canvas.addEventListener("mousemove", (e) => {mousePos = [e.clientX, e.clientY]})

const sphere = setupSphere(earthData[earthData.length - 1][0], earthData[earthData.length - 1][1], 0.4)
var time = 0

// Main loop
function updateDisplay(timestamp) {
    ctx.clearRect(-canvas.width * 0.5, -canvas.height * 0.5, canvas.width, canvas.height)

    const deltaTime = (timestamp - time) / 1000
    time = timestamp

    if (mouseDown) {
        deltaPos = [mousePos[0] - startPos[0], startPos[1] - mousePos[1]]
    }
    const anglePerSecond = (deltaPos[0] == 0 && deltaPos[1] == 0 ? 0 : (deltaPos[0] ** 2 + deltaPos[1] ** 2) * dragFactor)
    rotationAxis = (deltaPos[0] == 0 && deltaPos[1] == 0 ? rotationAxis : la.norm([deltaPos[1], -deltaPos[0], 0]))
    totalRad += anglePerSecond * deltaTime * (Math.PI / 180)
    totalRad += (totalRad < 0 ? Math.PI * 2 : (totalRad > Math.PI * 2 ? -Math.PI * 2 : 0))
    const rotationMat = la.rotMatAxis(totalRad, rotationAxis)

    gameVertices = []
    let frameVertices = []
    for (let i = 0; i < sphere.v.length; i++) {
        let gameVertex = la.multMat([rotationMat], sphere.v[i])
        gameVertices.push(gameVertex)
        frameVertices.push([gameVertex[0] * 0.5 * canvas.width, -(gameVertex[1] * 0.5 * canvas.height)])
    }

    gameNormals = []
    for (let i = 0; i < sphere.n.length; i++) {
        gameNormals.push(la.multMat([rotationMat], sphere.n[i]))
    }

    let renderInfo = []
    for (let i = 0; i < sphere.f.length; i++) {
        let averageDepth = 0
        let fragCentre = [0, 0, 0]
        for (let j = 0; j < sphere.f[i].length; j++) {
            averageDepth += gameVertices[sphere.f[i][j]][2]
            fragCentre = la.add(fragCentre, gameVertices[sphere.f[i][j]])
        }
        averageDepth /= sphere.f[i].length
        fragCentre = fragCentre.map(e => e / sphere.f[i].length)

        const lightFac = Math.max(0.4, la.dot(gameNormals[i], la.norm(la.sub(lightPos, fragCentre))))
        const hex = earthData[i].map(e => Math.round(e * lightFac)).map(e => (e < 16 ? "0" : "") + (e.toString(16)))

        renderInfo.push(
            [
                sphere.f[i], 
                "#" + hex[0] + hex[1] + hex[2],
                averageDepth
            ]
        )
    }
    renderInfo = renderInfo.sort((a, b) => b[2] - a[2])

    for (let i = 0; i < renderInfo.length; i++) {
        ctx.fillStyle = renderInfo[i][1]
        ctx.beginPath()
        ctx.moveTo(frameVertices[renderInfo[i][0][0]][0], frameVertices[renderInfo[i][0][0]][1])
        for (let j = 1; j < renderInfo[i][0].length; j++) {
            ctx.lineTo(frameVertices[renderInfo[i][0][j]][0], frameVertices[renderInfo[i][0][j]][1])
        }
        ctx.closePath()
        ctx.fill()
    }
    
    requestAnimationFrame(updateDisplay)
}

ctx.translate(canvas.width * 0.5, canvas.height * 0.5)
updateDisplay(0)
