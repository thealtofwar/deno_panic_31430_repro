import lume from "lume/mod.ts";
import mila from "npm:markdown-it-link-attributes:4.0.1";

const markdown = {
    plugins: [
        [mila, {
            target: "_blank",
            rel: "noopener",
        }],
    ],
};

const site = lume();

export default site;
