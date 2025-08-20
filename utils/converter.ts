const { config } = require("dotenv");
import { DOMParser } from "@xmldom/xmldom";
const { tag_chart, tag_dashboard, tag_marker } = require("./constants");
config();
export const convertXmltoJson = (responseData: string, tag: any) => {
  var validatedJson: string
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(responseData, "text/xml");
  const resultNode = xmlDoc.getElementsByTagName(tag)[0];
  switch (tag) {
    case tag_marker:
      validatedJson = resultNode?.textContent?.replace(",]", "]");
      break;
    case tag_chart:
      validatedJson = resultNode?.textContent?.replace(
        /( +)(?=[(\w* *]*":)/g,
        "_"
      );
      break;
    case tag_dashboard:
      validatedJson = resultNode?.textContent?.replace(
        /( +)(?=[(\w* *]*":)/g,
        "_"
      );
      break;
    default:
      validatedJson = resultNode?.textContent;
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
(module).exports = convertXmltoJson
