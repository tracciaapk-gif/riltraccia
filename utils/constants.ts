 export const tag_marker = "RilC_GetMultipleMarkersResult";
 export const tag_chart = "ReportPieChartResult";
 export const tag_dashboard = "DashboardResult";
 export const tag_default = "";
 export const NEW_URL =
    "https://traccia.ril.com/traccia/RIL_Android_WebAPI_Live/api/Service/";
 export const comms = (Payload: { query: any; requestName: any; }) =>
    NEW_URL + Payload.requestName + Payload.query;

(module).exports = {tag_marker,tag_chart,tag_dashboard,tag_default,NEW_URL,comms}