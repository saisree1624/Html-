// Demo data (replace with your real sourceData / API response)
export const sourceData = [
  {
    deviceIdValue: "TELE2TESTEID",
    eid: "8903302439901810020250000000521",
    accountName: "TESLA",
    activeIccid: "8900215100000055142",
    activeImsi: "990215100055142",
    activeMsisdn: "882355100055142",
    carrierName: "TMOBILE",
    mostRecentActivity: "Swap carrier",
  },
  {
    deviceIdValue: "AUTO123",
    eid: "1233456789012345678901234567890",
    accountName: "TESLA",
    activeIccid: "8990215100000072743",
    activeImsi: "990215100072743",
    activeMsisdn: "882355100072743",
    carrierName: "Tele2",
    mostRecentActivity: "Profile Download",
  },
];

// Generate more rows so pagination shows immediately
for (let i = 0; i < 120; i++) {
  sourceData.push({
    deviceIdValue: `DEVICE_${i + 1}`,
    eid: `89033024399018${String(1000000000000000 + i)}`,
    accountName: i % 3 === 0 ? "TESLA" : i % 3 === 1 ? "BMW" : "VManage",
    activeIccid: `89002151000000${String(50000 + i)}`,
    activeImsi: `9902151000${String(50000 + i)}`,
    activeMsisdn: `8823551000${String(50000 + i)}`,
    carrierName: i % 2 === 0 ? "ATT" : "TMOBILE",
    mostRecentActivity: i % 4 === 0 ? "Swap carrier" : "Profile Download",
  });
}
