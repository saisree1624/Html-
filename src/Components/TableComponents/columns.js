import React from "react";

export const getColumns = () => [
  { accessorKey: "deviceIdValue", id: "deviceIdValue", header: "Device ID" },
  { accessorKey: "eid", id: "eid", header: "EID" },
  { accessorKey: "accountName", id: "accountName", header: "Account Name" },
  { accessorKey: "activeIccid", id: "activeIccid", header: "Active ICCID" },
  { accessorKey: "activeImsi", id: "activeImsi", header: "Active IMSI" },
  { accessorKey: "activeMsisdn", id: "activeMsisdn", header: "Active MSISDN" },
  { accessorKey: "carrierName", id: "carrierName", header: "Carrier Name" },
  { accessorKey: "mostRecentActivity", id: "mostRecentActivity", header: "Most Recent Activity" },
];
