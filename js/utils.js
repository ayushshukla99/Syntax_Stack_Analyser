function isOpening(char) {
    return "({[".includes(char);
}

function isClosing(char) {
    return ")}]".includes(char);
}

function matches(open, close) {
    return (
        (open === '(' && close === ')') ||
        (open === '{' && close === '}') ||
        (open === '[' && close === ']')
    );
}