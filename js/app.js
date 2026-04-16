document.getElementById("analyzeBtn").addEventListener("click", () => {
    const code = document.getElementById("codeInput").value;

    const tokens = tokenize(code);
    const result = parse(tokens);

    displayTokens(tokens);
    displayResult(result);

    // 🔥 ADD THIS LINE (main call)
    highlightCode(code, result.errors);

    displayStack(result.steps);
});

// TOKENS
function displayTokens(tokens) {
    const container = document.getElementById("tokens");
    container.innerHTML = "";

    tokens.forEach(t => {
        container.innerHTML += `<span style="margin:5px">${t.value}</span>`;
    });
}


// RESULT
function displayResult(result) {
    const resultDiv = document.getElementById("result");

    if (result.success) {
        resultDiv.innerHTML = `<p class="success">Syntax is correct</p>`;
    } else {
        let html = `<p class="error">Errors Found:</p><ul>`;

        result.errors.forEach(err => {
            html += `<li>${err.message}</li>`;
        });

        html += "</ul>";
        resultDiv.innerHTML = html;
    }
}

// 🔥 ERROR HIGHLIGHT (clean solution)
function highlightCode(code, errors) {
    const container = document.getElementById("highlightedCode");

    if (!errors || errors.length === 0) {
        container.innerText = code;
        return;
    }

    let chars = code.split("");

    errors.forEach(err => {
        if (err.position !== null && chars[err.position]) {
            chars[err.position] =
                `<span class="error-char">${chars[err.position]}</span>`;
        }
    });

    container.innerHTML = chars.join("");
}


// STACK VISUALIZATION
function displayStack(steps) {
    const stackDiv = document.getElementById("stack");
    stackDiv.innerHTML = "";

    steps.forEach((step, index) => {
        let row = document.createElement("div");

        let action = document.createElement("p");
        action.innerText = `Step ${index + 1}: ${step.action}`;
        action.style.color = "#94a3b8";

        row.appendChild(action);

        step.stack.forEach(item => {
            let span = document.createElement("span");
            span.className = "stack-item";
            span.innerText = item;
            row.appendChild(span);
        });

        stackDiv.appendChild(row);
    });
}