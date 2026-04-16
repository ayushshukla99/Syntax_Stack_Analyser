function tokenize(code) {
    let tokens = [];

    for (let i = 0; i < code.length; i++) {
        let char = code[i];

        if ("(){}[]".includes(char)) {
            tokens.push({
                type: "DELIMITER",
                value: char,
                position: i
            });
        }
    }

    return tokens;
}