input.onButtonPressed(Button.A, function () {
    basic.showString("" + (randint(1, 6)))
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
})
