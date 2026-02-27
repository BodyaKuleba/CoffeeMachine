function CoffeeMachine(power) {
    this.waterAmount = 50
    let globalWaterCapacity = 2000
    let timerID
    let WATER_HEAT_CAPACITY = 4200
    let CoffeeColor = "#51433aff"
    let CoffeeIsBrewing = false
    let CupCleaned = true

    const arrowSound = new Audio("Sounds/ArrowsSound.mp3")

    const AddWater = document.querySelector("#waterAddText")
    const RemoveWater = document.querySelector("#waterRemoveText")
    const ScrollCoffeeLeft = document.querySelector("#ScrollCoffeeLeft")
    const ScrollCoffeeRight = document.querySelector("#ScrollCoffeeRight")

    AddWater.textContent = ">"
    RemoveWater.textContent = "<"

    ScrollCoffeeLeft.textContent = "<"
    ScrollCoffeeRight.textContent = ">"

    const coffeeList = [
        {
            type: "Cappuccino",
            color: "#51433aff",
            milkCostRatio: 2,
        },
        {
            type: "Americano",
            color: "#5e4d42",
            milkCostRatio: 3,
        },
        {
            type: "Espresso",
            color: "#392e27ff",
            milkCostRatio: 3,
        },
        {
            type: "Latte",
            color: "#d0aa91ff",
            milkCostRatio: 3,
        },
        {
            type: "Arabica",
            color: "#362b24ff",
            milkCostRatio: 3,
        },
        {
            type: "Lungo",
            color: "#664d3e",
            milkCostRatio: 3,
        },
        {
            type: "Mocha",
            color: "#c79777",
            milkCostRatio: 3,
        },
        {
            type: "Macchiato",
            color: "#e0b89e",
            milkCostRatio: 3,
        },
        {
            type: "Frappe",
            color: "#c79777",
            milkCostRatio: 3,
        },
        {
            type: "Cortado",
            color: "#e4a57c",
            milkCostRatio: 3,
        },
        {
            type: "Red Eye",
            color: "#503e32",
            milkCostRatio: 3,
        },
        {
            type: "Special Brew",
            color: "#c385efff",
            milkCostRatio: "All",
        },
        {
            type: "Hot Water",
            color: "#c0dcfaff",
            milkCostRatio: 0,
        },
    ]

    let currentIndex = 0

    this.next = function () {
        arrowSound.currentTime = 0
        arrowSound.play()
        currentIndex = (currentIndex + 1) % coffeeList.length
        updateCoffeeScreen()
    }

    this.last = function () {
        arrowSound.currentTime = 0
        arrowSound.play()
        currentIndex = (currentIndex - 1 + coffeeList.length) % coffeeList.length
        updateCoffeeScreen()
    }

    let messageOnScreen = false

    function messageSystem(timeoutTime, className, textContentV) {
        const messageDiv = document.querySelector("#messageDiv")
        const messageText = document.querySelector("#messageText")

        if (messageOnScreen !== true) {
            messageOnScreen = true
            messageText.textContent = textContentV
            messageDiv.classList.remove()
            messageDiv.classList.add(className)
            messageDiv.style.transform = "rotateY(0)"
            messageDiv.style.left = 0
            setTimeout(function () {
                messageOnScreen = false
                messageDiv.style.transform = "rotateY(90deg)"
                messageDiv.style.left = "-13%"
            }, timeoutTime)
        }
    }

    function updateCoffeeScreen() {
        let currentSelection = coffeeList[currentIndex]
        const CoffeeColorDisplay = document.querySelector("#colorDisplay")
        const CoffeeTextDisplay = document.querySelector("#CoffeeTextDisplay")

        CoffeeTextDisplay.textContent = currentSelection.type
        CoffeeColor = currentSelection.color
        CoffeeColorDisplay.style.backgroundColor = CoffeeColor

    }
    let currentWaterHeight = 100
    function calcWaterDisplayHeight(amount) {
        if (currentWaterHeight <= 0) return
        const waterDisplay = document.querySelector("#waterDisplay")
        let waterAmountPercent = (amount / 2000) * 100
        currentWaterHeight -= waterAmountPercent
        waterDisplay.style.height = `${currentWaterHeight}%`
    }

    this.addWater = function () {
        const waterTextDisplay = document.querySelector("#waterTextDisplay")
        if (this.waterAmount >= 250) {
            return
        } else {
            console.log("balls");
            this.waterAmount += 50
            waterTextDisplay.textContent = `${this.waterAmount}ml`
        }
    }

    this.lowerWater = function () {
        const waterTextDisplay = document.querySelector("#waterTextDisplay")
        if (this.waterAmount <= 50) {
            return
        } else {
            console.log("balls2")
            this.waterAmount -= 50
            waterTextDisplay.textContent = `${this.waterAmount}ml`
        }
    }

    let getBoilTime = function () {
        return this.waterAmount * WATER_HEAT_CAPACITY * 80 / power
    }.bind(this)

    function onReady() {
        const cupDiv = document.querySelector("#cupDiv")
        const liqDisplay = document.querySelector("#liquidDisplay")
        const StreamDiv = document.querySelector("#coffeeStreamDiv")
        const StreamDisplay = document.querySelector("#coffeeStreamDisplay")

        CoffeeIsBrewing = false
        StreamDiv.style.justifyContent = "end"
        StreamDisplay.style.height = "0%"
        cupDiv.classList.remove("shakeClassDecoration")
        messageSystem(2000, "coffeeMessageDiv", `${coffeeList[currentIndex].type} is done!`)
        liqDisplay.style.opacity = "1"
    }

    this.run = function () {
        if (CoffeeIsBrewing == false && CupCleaned == true && currentWaterHeight > 0) {
            const StreamDiv = document.querySelector("#coffeeStreamDiv")
            const StreamDisplay = document.querySelector("#coffeeStreamDisplay")
            const liqDisplay = document.querySelector("#liquidDisplay")
            const cupDiv = document.querySelector("#cupDiv")

            CoffeeIsBrewing = true
            CupCleaned = false
            liqDisplay.style.opacity = "0"
            liqDisplay.style.backgroundColor = CoffeeColor
            StreamDiv.style.justifyContent = "start"
            StreamDisplay.style.backgroundColor = CoffeeColor
            StreamDisplay.style.height = "100%"
            calcWaterDisplayHeight(this.waterAmount)
            cupDiv.classList.add("shakeClassDecoration")
            console.log(getBoilTime());
            timerID = setTimeout(onReady, getBoilTime())
        } else if (CoffeeIsBrewing == true) {
            messageSystem(2000, "coffeeMessageDiv", `${coffeeList[currentIndex].type} is being made!`)
        } else if (CoffeeIsBrewing == false && CupCleaned == false) {
            messageSystem(2000, "coffeeMessageDiv", "Cup is full!")
        } else if (currentWaterHeight <= 0) {
            messageSystem(2000, "coffeeMessageDiv", "Not enough water")
        }
    }

    this.stop = function () {
        if (CoffeeIsBrewing == true) {
            const cupDiv = document.querySelector("#cupDiv")
            const StreamDisplay = document.querySelector("#coffeeStreamDisplay")
            const StreamDiv = document.querySelector("#coffeeStreamDiv")
            const liqDisplay = document.querySelector("#liquidDisplay")

            CoffeeIsBrewing = false
            CupCleaned = true
            cupDiv.classList.remove("shakeClassDecoration")
            StreamDiv.style.justifyContent = "end"
            StreamDisplay.style.height = "0"
            clearTimeout(timerID)
            messageSystem(2000, "coffeeMessageDiv", "Brewing is stopped.")
            liqDisplay.style.opacity = "0"
        } else if (CupCleaned == false && CoffeeIsBrewing == false) {
            const liqDisplay = document.querySelector("#liquidDisplay")

            CupCleaned = true
            messageSystem(2000, "coffeeMessageDiv", "Cup is cleaned.")
            liqDisplay.style.opacity = "0"
        } else if (CupCleaned == true && CoffeeIsBrewing == false) {
            messageSystem(2000, "coffeeMessageDiv", "Cup is already clean.")
        }
    }
}

const RunBtn = document.querySelector("#runBtn")
const StopBtn = document.querySelector("#stopBtn")

const BtnLeft = document.querySelector("#BtnLeft")
const BtnRight = document.querySelector("#BtnRight")

const LowerWater = document.querySelector("#LowerWater")
const AddWater = document.querySelector("#AddWater")

let coffeeMachine = new CoffeeMachine(20000)
coffeeMachine.waterAmount = 50


BtnLeft.addEventListener("mousedown", (e) => {
    coffeeMachine.last()
})

BtnRight.addEventListener("mousedown", (e) => {
    coffeeMachine.next()
})

LowerWater.addEventListener("mousedown", (e) => {
    coffeeMachine.lowerWater()
})

AddWater.addEventListener("mousedown", (e) => {
    coffeeMachine.addWater()
})

RunBtn.addEventListener("mousedown", (e) => {
    coffeeMachine.run()
})

StopBtn.addEventListener("mousedown", (e) => {
    coffeeMachine.stop()
})