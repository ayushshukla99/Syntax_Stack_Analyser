function parse(tokens) {
    let stack = [];
    let steps = [];
    let errors = [];

    for (let token of tokens) {
        let char = token.value;

        if (isOpening(char)) {
            stack.push(char);

            steps.push({
                stack: [...stack],
                action: `PUSH '${char}'`
            });

        } else if (isClosing(char)) {

            if (stack.length === 0) {
                errors.push({
                    message: `Unmatched '${char}' at position ${token.position}`,
                    position: token.position
                });

                continue; // 🔥 continue instead of return
            }

            let top = stack.pop();

            steps.push({
                stack: [...stack],
                action: `POP '${top}' for '${char}'`
            });

            if (!matches(top, char)) {
                errors.push({
                    message: `Mismatched '${char}' at position ${token.position}`,
                    position: token.position
                });
            }
        }
    }

    // Remaining opening brackets
    while (stack.length > 0) {
        let remaining = stack.pop();

        errors.push({
            message: `Unmatched opening '${remaining}'`,
            position: null
        });
    }

    return {
        success: errors.length === 0,
        errors: errors,
        steps
    };
}