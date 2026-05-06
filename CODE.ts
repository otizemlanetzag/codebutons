// @color=#00852B icon="\uf11b" block="קוד סודי"
namespace SecretCode {
    let currentInput = ""
    let secretSequence = "ABBB"

    //% block="הגדר קוד סודי ל- %code"
    //% code.defl="ABBB"
    export function setSecretCode(code: string) {
        secretSequence = code
        currentInput = ""
    }

    //% block="כאשר הקוד הסודי מוזן"
    export function onCodeEntered(handler: () => void) {
        control.onEvent(102, 1, handler)
    }

    function checkPress(button: string) {
        currentInput += button

        // בדיקה באמצעות חיתוך מחרוזת במקום startsWith
        if (secretSequence.substr(0, currentInput.length) !== currentInput) {
            if (secretSequence.substr(0, 1) === button) {
                currentInput = button
            } else {
                currentInput = ""
            }
        }

        if (currentInput === secretSequence) {
            currentInput = ""
            control.raiseEvent(102, 1)
        }
    }

    input.onButtonPressed(Button.A, function () {
        checkPress("A")
    })

    input.onButtonPressed(Button.B, function () {
        checkPress("B")
    })
}
