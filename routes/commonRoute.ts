import axios from "axios";
import { config } from "dotenv";
import Router from "express";
import { Agent } from "https";

import { comms } from "../utils/constants";
import { convertXmltoJson } from '../utils/converter';
import fs from "fs"
config();
const router = Router();

const sampleHeaders = (soapAction: any) => {
    return {
        "Content-Type": "text/xml;charset=UTF-8",
        soapAction: `http://tempuri.org/${soapAction}`,
    };
};

router.post(`/login`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;
    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                res.send((response.data, tag));
            })
            .catch((error) => console.log(error));
    })();
});

router.post(`/profile`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                res.send(convertXmltoJson(response.data, tag));
            })
            .catch((error) => console.log(error));
    })();
});

router.post(`/markers`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    res.status(200).send({ message: "Error in userid" });
                }
                res.send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/dashboard`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    return res
                        .status(400)
                        .send({ message: "No Vehicles listed" });
                }
                res.status(200).send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/reportchart`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    return res
                        .status(400)
                        .send({ message: "No Chart Data Found" });
                }
                res.status(200).send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/vehiclemovement`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp || resp === "No Record Found") {
                    return res.status(200).send({
                        message: "No movement details found on this date",
                    });
                } else {
                    return res.status(200).send(resp);
                }
            })
            .catch((error) => console.log(error));
    })();
});

router.post(`/livetracking`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    res.status(200).send({
                        message:
                            "No nearest vehicle found from your current location",
                    });
                }
                res.send(resp);
            })
            .catch((error) => console.log(error));
    })();
});

router.post(`/nearvehicle`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    res.status(200).send({
                        message: "Vehicle live track not available",
                    });
                }
                res.send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/alerts`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;

    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    res.status(400).send({ message: "Something Went Wrong" });
                }
                res.send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/reports`, async (req, res) => {
    const { urlParams, xmlRequest, tag, action } = req.body;
    const url = process.env.BASE_URL + urlParams;
    (async () => {
        await axios
            .post(url, xmlRequest, {
                headers: sampleHeaders(action),
                httpsAgent: new Agent({ rejectUnauthorized: false }),
            })
            .then((response) => {
                const resp = convertXmltoJson(response.data, tag);
                if (!resp) {
                    res.status(400).send({ message: "Something Went Wrong" });
                }
                res.send(resp);
            })
            .catch((error) => console.log(error));
    })();
});
router.post(`/v2/login`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
                console.log(jsonData);
                
            }
        });
    })();
});

router.post(`/v2/profile`, async (req, res, next) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    res.setHeader("Cache-Control", "s-maxage=86400");
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/markers`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/movement`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    res.setHeader("Cache-Control", "s-maxage=86400");
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/liveTrack`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);

    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/nearbyvehicles`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/alerts`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/reports`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);
    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/dashboard`, async (req, res, next) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);

    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.post(`/v2/piechart`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);

    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});
router.get("/.well-known",async(req,res)=>{
    const data = fs.readFileSync("../.well-known/assetlinks.json");
    res.status(200).json(data);
})
router.post(`/v2/tripDetails`, async (req, res) => {
    const { query, requestName } = req.body;
    const Payload = { query, requestName };
    const url = comms(Payload);

    (async () => {
        const response = await axios.get(url, {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            responseType: "stream",
            httpsAgent: new Agent({ rejectUnauthorized: false }),
        });
        let data = "";
        response.data.on("data", (chunk:any) => {
            data += chunk.toString();
        });
        response.data.on("end", () => {
            const stringResponse = JSON.stringify(data);
            if (stringResponse.match("html") || data === undefined) {
                res.status(400).json({
                    message: "server returns not found",
                });
            } else {
                const jsonData = JSON.parse(data);
                res.status(200).send(jsonData);
            }
        });
    })();
});


export default router
