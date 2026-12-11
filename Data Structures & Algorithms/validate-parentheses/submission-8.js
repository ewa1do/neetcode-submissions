// I create a stack class instead of using an array because I like to overkill 
class Stack {
    constructor() {
        this.top = null;
        this.bottom = null;
        this.length = 0;
    }

    peek() {
        return this.top;
    }

    getLen() {
        return this.length;
    }

    push(value) {
        const newNode = {value, next: null};

        if (!this.length) {
            this.top = newNode;
            this.bottom = newNode;
        } else {
            const holdingPointer = this.top;

            this.top = newNode;
            newNode.next = holdingPointer;
        }

        this.length += 1;
        return this;
    }

    pop() {
        if (!this.pop) return null;

        if (this.top === this.bottom) this.bottom = null;

        const nextElement = this.top.next;

        this.top = nextElement;

        this.length -= 1;

        return this;
    }
}


class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const stringArr = s.split('');
        const stack = new Stack();

        const openBrackets = {
            "(": true,
            "[": true,
            "{": true,
        }

        const closingBrackets = {
            ")": true, 
            "]": true, 
            "}": true 
        }


        const validBracket = {
            ")": "(",
            "]": "[",
            "}": "{"
        }

        let i = 0;

        if (openBrackets[stringArr[s.length -1]]) return false;

        if (s.length % 2 !== 0) return false


        for (let i = 0; i < stringArr.length; i++) {
            const char = stringArr[i];

            // first one and is not open
            if (!stack.getLen() && !openBrackets[char]) {
                return false;
            }

            // if it's open brancket 
            // push into stack and continue with next
            if (openBrackets[char]) {
                stack.push(char);
            }

            // if value on top of stack is not  
            // the open for this closing bracket  
            if (closingBrackets[char]) {
                const peek = stack.peek().value;

                if (validBracket[char] === peek) {
                    stack.pop()
                } else {
                    return false;
                }
            }


            // if (validBracket[char] !== stack.peek().value) {
            //     return false;
            // }

            // stack.pop();
        }

        return !stack.getLen() ? true : false;
    }
}
