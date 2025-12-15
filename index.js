let notifFade = document.querySelector("#fade")
let lock = false
function createNotif(mode = 'fade') {
    if (lock) {
        return;
    }
    if (mode == 'fade') {
        notifFade.style.webkitFilter = "blur(0px)"
        notifFade.style.right = "0%"
        lock = true
        setTimeout(() => {
            lock = false;
            notifFade.style.right = "-17%"
        }, 1500)
    }
    if (mode == 'blur') {
        lock = true
        notifFade.style.right = "0%"
        setTimeout(() => {
            notifFade.style.webkitFilter = "blur(100px)"
        }, 1500)
        setTimeout(() => {
            notifFade.style.right = "-17%"
        }, 2000)
        setTimeout(() => {
            lock = false
            notifFade.style.webkitFilter = "blur(0px)"
        }, 3000)
    }
}
function changeContent() {
    let text = document.getElementById("element")
    text.textContent = "Another sample text"
}
function changeColor() {
    let text = document.querySelectorAll(".title")
    text.forEach((e) => {
        e.style.color == "blue" ? e.style.color = "black" : e.style.color = "blue "
    })
}
function clickMe() {
    let button = document.querySelector('#test5')
    setTimeout(()=> {
        button.style.padding = "12px 30px"
        button.style.backgroundColor = "#313131ff"
        button.style.color = "#00ff6d"
        button.style.border = "2px solid #00ff6d"
    }, 800)
}
function sevenClick() {
    let input = document.querySelector("#sevenInput").value
    sevenBoom(input.split(","))
}
function sevenBoom(array) {
    let text = document.querySelector("#sevenBoom")
    if (array.join("").includes("7")) {
        text.textContent = "Boom!"
    } else {
        text.textContent = "No 7 there"
    }
}
function arrayClick() {
    let input = document.querySelector("#arrayInput").value
    let array = input.split(",")
    for (item in array) {
        array[item] = array[item].trim()
    }
    arrayFrequency(array)
}
function arrayFrequency(array) {
    let obj = {}
    let text = document.querySelector("#objectResult")
    for (item of array) {
        obj[item] = (obj[item] || 0) + 1
    }
    text.textContent = JSON.stringify(obj, "", 1).replaceAll('"\\', "").replaceAll('\\"', "").replace(/"([^"]+)":/g, '$1:')
}
function disariumClick() {
    let input = document.querySelector("#disariumInput").value
    disarium(input)
}
function disarium(number) {
    let text = document.querySelector("#disariumResult")
    let result = 0;
    for (i = 0; i < number.length; i++) {
        result += Number(number[i])**(i+1)
    }
    if (result == Number(number)) {
        console.info(result, number);
        text.textContent = "true"
    } else {
        text.textContent = "false"
    }
}
function swapClick() {
    let input = document.querySelector("#swapInput").value
    swap(input.replaceAll("\"", "").split(","))
}
function swap(input) {
    let text = document.querySelector("#swapResult")
    if (input.length < 3) {
        swapResult.textContent = "Wrong format"
        return;
    }
    if (!input[0].includes(input[1]) || !input[0].includes(input[2])) {
        swapResult.textContent = "Nothing to swap"
        return;
    }
    let result = ''
    for (i = 0; i < input[0].length; i++) {
        if (input[0][i] == input[1].trim()) {
            result += input[2].trim()
            continue
        }
        if (input[0][i] == input[2].trim()) {
            result += input[1].trim()
            continue
        }
        result += input[0][i]
    }
    swapResult.textContent = result
}
function pronicClick() {
    let input = document.querySelector("#pronicInput").value
    pronic(Number(input))
}
function pronic(number) {
    let text = document.querySelector("#pronicResult")
    if (number < 0) {
        text.textContent = "false"
        return;
    }
    if (number == 0) {
        text.textContent = "true"
        return;
    }
    for (let i = 0; i * i <= number; i++) {
        if (i * (i + 1) === number) {
            text.textContent = "true"
            return;
        }
    }

    text.textContent = "false"
}
function camelClick() {
    let input = document.querySelector("#camelInput").value
    camel(input)
}
function camel(string) {
    string = string.trim()
    let result = '', flag = false;
    let text = document.querySelector("#camelResult")
    for (i = 0; i < string.length; i++) {
        if (string[i] == " " || string[i] == "-" || string[i] == "_") {
            flag = true;
            continue
        }
        if (i == 0) {
            result += string[0].toLowerCase()
            continue;
        }
        result += flag == true ? string[i].toUpperCase() : string[i].toLowerCase()
        flag = false;
    }
    text.textContent = result
}
function repeatClick() {
    let input = document.querySelector("#repeatInput").value
    repeat(input)
}
function repeat(string) {
    string = string.trim()
    let text = document.querySelector("#repeatResult")
    let obj = {}
    for (element of string) {
        obj[element] = (obj[element] || 0) + 1
        if (obj[element] == 2) {
            text.textContent = element
            return;
        }
    }
    text.textContent = -1;
}

function pluralClick() {
    let input = document.querySelector("#pluralInput").value.replaceAll(" ", '').replaceAll("\"", "")
    console.log(input, input.split(","))
    plural(input.split(","))
}
function plural(array) {
    let text = document.querySelector("#pluralResult")
    let result = [], flag = []
    for (item of array) {
        if (!result.includes(item)) {
            result.push(item)
            flag.push(false)
        } else {
            if (!flag[result.indexOf(item)]) {
                flag[result.indexOf(item)] = true
            }
        }
    }
    for (element in result) {
        if (flag[element]) {
            result[element] = pluralize(result[element])
        }
    }
    text.textContent = `[`
    for (let i = 0; i < result.length; i++) {
        if (i < result.length - 1) {
            text.textContent += `"${result[i]}", `
        } else {
            text.textContent += `"${result[i]}"`
        }
    }
    text.textContent += `]`

}
function pluralize(text) {
    let es_arr = ["ss", "sh", "ch",], es_arr2 = ["s","x","z"], result = text, eol = text[text.length-1], eol2 = text.slice(text.length-2, text.length), rest = text.slice(0, text.length-1)
    if (eol == "y") {
        result = rest+"ies"
    }
    else {
        if (es_arr.includes(eol2) || es_arr2.includes(eol)) {
            result = text+"es"
        }
        else {
            result = text+"s"
        }
    }
    return result
}

function click2() {
    let input = document.querySelector("#input").value
    start(input)
}
function start(string) {
    string = string.trim()
    let text = document.querySelector("#result")
    let obj = {}
    console.log(3)
    for (let i = 0; i < string.length; i++) {
        console.log(string[i])
        obj[string[i]] = (obj[string[i]] || [])
        obj[string[i]].push(i)
    }
    text.textContent = JSON.stringify(obj, null, 1).replace(/"([^"]+)":/g, '$1:');
}
function background() {
    document.body.style.background = "#c3f7ffff"
}