const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let size = 20
let isPressed = false
let color = 'black'
let  x
let y

canvas.addEventListener('mouseup',()=>{
    isPressed = false
    x = undefined
    y = undefined

})
canvas.addEventListener('mousemove',()=>{
    if(isPressed){
        const x2 = e.offsetX
        const y2 = e.offsetY

        drawCircle(x2, y2)
        drawLine(x, y, x2, y2)

        x= x2
        y= y2
    }


})

canvas.addEventListener('mousedown',()=>{
    isPressed = true
    x = e.offsetX 
    y = e.offsetY

})

function drawCircle(x,y){
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2, true)
    ctx.fillStyle = color
    ctx.fill()
}

function drawLine(x1,y1){
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = color
    ctx.lineWidth = size * 2
    ctx.strocke()

}
drawCircle(100,200)
drawLine(300, 300, 300, 500 )



