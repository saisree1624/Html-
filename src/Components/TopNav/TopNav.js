import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Tabs, Tab } from "@magnetic/tabs";
import { Flex } from "@magnetic/flex";

import {
  SquaresFour,
  Megaphone,
  Users,
  Buildings,
  Key,
  ChartBar,
} from "phosphor-react";

const NAV = [
  { label: "eSIM Inventory", path: "/", icon: <SquaresFour size={18} /> },
  { label: "Campaigns", path: "/campaigns", icon: <Megaphone size={18} /> },
  { label: "Users", path: "/users", icon: <Users size={18} /> },
  { label: "Accounts", path: "/accounts", icon: <Buildings size={18} /> },
  { label: "Carrier Access Mana...", path: "/carrier-access", icon: <Key size={18} /> },
  { label: "Analytics", path: "/analytics", icon: <ChartBar size={18} /> },
];

export default function TopNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeIndex = Math.max(0, NAV.findIndex((x) => x.path === location.pathname));

  return (
    <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
      <Flex
        direction="horizontal"
        align="center"
        justify="space-between"
        style={{ padding: "10px 16px" }}
      >
        <div style={{ fontWeight: 700 }}>Cisco eSIM Flex</div>

        <Tabs selectedIndex={activeIndex} onChange={(idx) => navigate(NAV[idx].path)}>
          {NAV.map((item) => (
            <Tab key={item.path} label={item.label} icon={item.icon} />
          ))}
        </Tabs>

        <div style={{ fontSize: 12, opacity: 0.75 }}>pavanEsimSuperAdm ▾</div>
      </Flex>
    </div>
  );
}
