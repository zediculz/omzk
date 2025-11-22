
interface TextOptions {
    case?: "upper" | "lower" | "capital",
    slash?: string
}

const alpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

class Rheus {

    id(limit?: number) {
        const LIMIT = limit === undefined ? this.#loopRand(6) : this.#loopRand(limit as number)
        const rand = Math.floor(Math.random() * LIMIT)
        return rand
    }

    text(length?: number, option?: TextOptions) {
        //const LIMIT = limit === undefined ? this.#loopRand(6) : this.#loopRand(limit as number)
        const text = length !== undefined ? this.#loopText(length as number) : this.#loopText(6)

        if (option !== undefined) {
            if (option.case === "upper") {
                return text.toLocaleUpperCase()
            } else if (option.case === "lower") {
                return text.toLocaleLowerCase()
            } else if (option.case === "capital") {
                const t = text[0].toLocaleUpperCase()
                const textVal = `${t}${text}`

                if (option.slash !== undefined) {
                    const len = () => {
                        const v = length as number / 2
                        return v.toLocaleString()
                    }
                    const dl = length !== undefined ? parseInt(len()) : 3
                    let newText = ""
                    for (let index = 0; index < text.length; index++) {
                        const e = text[index];
                        newText += `${e}`

                        if (dl === index + 1) {
                            newText += `${option.slash}`
                        }
                    }

                    return `${t}${newText}`
                } else {
                    return textVal
                }
            } else {
                return text
            }
        } else {
            console.log(this.#SLASH(text, option))
            return text
        }
    }

    #loopRand(limit: number) {
        let text = ""
        for (let index = 0; index < limit; index++) {
            text += "9"
        }

        return parseInt(text)
    }

    #loopText(limit: number) {
        const alphaRand = () => {
            const r = Math.floor(Math.random() * alpha.length)

            if (r > 26) {
                return r - 1
            } else {
                return r
            }
        }
        const rand = (id: number) => alpha[id]

        let text = ""
        for (let index = 0; index < limit; index++) {
            text += `${rand(alphaRand())}`
        }

        return text as string
    }

    #SLASH(text: string, option?: TextOptions) {
        if (option) {
            if (option.slash !== undefined) {
                const len = () => {
                    const v = length as number / 2
                    return v.toLocaleString()
                }
                const dl = length !== undefined ? parseInt(len()) : 3
                let newText = ""
                for (let index = 0; index < text.length; index++) {
                    const e = text[index];
                    newText += `${e}`

                    if (dl === index + 1) {
                        newText += `${option.slash}`
                    }
                }

                return `${newText}`
            } else {
                return text
            }
        }
    }
}

const rheus = new Rheus()
console.log(rheus.id(10))
console.log(rheus.text(9, { case: "capital", slash: "-" }))
console.log(rheus.text(20, { slash: "-" }))
