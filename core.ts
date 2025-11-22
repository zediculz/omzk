
interface TextOptions {
    case?: "upper" | "lower" | "capital",
    slash?: string,
    slashNumber?: number
}

const alpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

export default class Omzk {
    id(length?:number) {
        const LEN = length === undefined ? this.#resId(6) : this.#resId(length as number)
        return Math.floor(Math.random() * LEN)
    }

    text(length?: number, option?: TextOptions){
        const text = length !== undefined ? this.#resText(length as number) : this.#resText(6)
        
        if(option === undefined) {
            return text
        } else {
            if (option.case !== undefined && option.slash !== undefined) {
                const casedText = this.#CASE(option, text)
                return this.#SLASH(option, casedText as string)
            } else if (option.case !== undefined && option.slash === undefined) {
                const result = this.#CASE(option, text)
                return result
            }
            else if (option.case === undefined && option.slash !== undefined) {
                return this.#SLASH(option, text as string)
            }
        }
    }

    #resId(limit: number) {
        let text = ""
        for (let index = 0; index < limit; index++) {
            text += "9"
        }

        return parseInt(text)
    }


    #resText(limit: number) {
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

    #SLASH(option: TextOptions, text: string) {
        
        const dl = this.#SlASHNumber(option)
        const len = Math.round(text.length / dl)
        console.log("LENGTH: ", len)
        let t = ""

        for (let index = 0; index < text.length; index++) {
            const el = text[index];
            t += `${el}`
            if (index === len - 1) {
                t += `${option.slash}${el}`
            }
        }

        //console.log("VALUE: ", t)
        return t
    }

    #SlASHNumber(option:TextOptions) {
        if (option.slashNumber === undefined) {
            return 2
        } else {
            //console.log(option)
            return 2
        }
    }

    #CASE(option:TextOptions, text:string) {
        if (option.case === "upper") {
            return text.toLocaleUpperCase()
        } else if (option.case === "lower") {
            return text.toLocaleLowerCase()
        } else if (option.case === "capital") {
            let t = ""
            for (let index = 0; index < text.length; index++) {
                const el = text[index];
                if (index === 0) {
                    t += `${el.toLocaleUpperCase()}`
                } else {
                    t += `${el}`
                }
            }

            return t
        }
    }
}
