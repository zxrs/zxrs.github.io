/**
 * @param {string} input "Lua script"
 * @return {Promise<string>}
 */
const run = async (input) => {
    return await window.lua(input);
};

const onclick = async () => {
    const text = document.querySelector("#text");
    // console.log(text.value);
    const result = await run(text.value);
    alert(result);
    text.focus();
};

const onload = () => {
    const run = document.querySelector("#run");
    run.addEventListener("click", onclick);
};

window.addEventListener("DOMContentLoaded", onload);
