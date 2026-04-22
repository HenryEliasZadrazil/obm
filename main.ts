input.onGesture(Gesture.Shake, function () {
    pins.servoWritePin(servo360, 120)
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        basic.pause(400)
    }
})
let servo360 = 0
basic.showString("Hello!")
servo360 = AnalogPin.P1
servo360 = AnalogPin.P2
basic.forever(function () {
	
})
