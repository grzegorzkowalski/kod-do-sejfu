let correctSequence: string[] = ["B", "LOGO", "B", "A"]
let sequenceIndex = 0
let logoWasPressed = false

function handleInput(button: string) {
    if (button == correctSequence[sequenceIndex]) {
        sequenceIndex += 1
        if (sequenceIndex == correctSequence.length) {
            basic.showString("4576")
            sequenceIndex = 0
        }
    } else {
        basic.showString("X")
        sequenceIndex = 0
    }
}

// Przycisk A (lewo)
input.onButtonPressed(Button.A, function () {
    handleInput("A")
})

// Przycisk B (prawo)
input.onButtonPressed(Button.B, function () {
    handleInput("B")
})

// Logo - sprawdzane ręcznie w pętli, bo nie ma eventu onLogoPressed
basic.forever(function () {
    let logoIsPressedNow = input.logoIsPressed()
    if (logoIsPressedNow && !logoWasPressed) {
        handleInput("LOGO")
    }
    logoWasPressed = logoIsPressedNow
    basic.pause(50)
})