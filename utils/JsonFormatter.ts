import { tag_chart, tag_dashboard, tag_marker } from "./constants";
export var JsonFormatter = function (responseData: string, tag: any) {
    var validatedJson: string;
    switch (tag) {
        case tag_marker:
            validatedJson = responseData?.replace(",]", "]");
            break;
        case tag_chart:
            validatedJson = responseData?.replace(/( +)(?=[(\w* *]*":)/g, "_");
            break;
        case tag_dashboard:
            validatedJson = responseData?.replace(/( +)(?=[(\w* *]*":)/g, "_");
            break;
        default:
            validatedJson = responseData;
            break;
    }
    if (!validatedJson) {
        console.log("error in conversion xml to json", validatedJson);
        return null;
    }
    try {
        return JSON.parse(validatedJson);
    } catch (error) {
        return validatedJson;
    }
};

(module).exports = JsonFormatter