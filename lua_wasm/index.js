/**
 * @param {string} input "Lua script"
 * @return {Promise<string>}
 */
const run = async (input) => {
    return await window.lua(input);
};

const onclick = async () => {
    const text = document.querySelector("#text");
    if (!text) {
        return;
    }

    console.log(text.value);
    const result = await run(text.value);
    alert(result);
};

const onload = () => {
    const run = document.querySelector("#run");
    if (!run) {
        return;
    }
    run.addEventListener("click", onclick);
};

window.addEventListener("DOMContentLoaded", onload);
