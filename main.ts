basic.forever(function () {
    from microbit import *

compteur = 0

    while True:
        if button_a.was_pressed():
            compteur += 1

    if compteur == 5:
        for i in range(5):
            display.show(Image.YES)  # allume les LEDs
    sleep(500)               # pause 500 ms
    display.clear()          # éteint les LEDs
    sleep(500)

    compteur = 0  # remise à zéro du compteur
})
