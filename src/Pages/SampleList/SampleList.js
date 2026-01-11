import React, { useEffect, useMemo, useState } from "react";

import { Flex } from "@magnetic/flex";
import { Container } from "@magnetic/container";
import { Table, useRowSelection } from "@magnetic/table";
import { Button } from "@magnetic/button";
import { Input } from "@magnetic/input";
import { Select } from "@magnetic/select";

import { getColumns } from "../../Components/TableComponents/columns";
import { sourceData } from "../../Constants/Data/ListData";

export default function SampleList() {
  const columns = useMemo(() => getColumns(), []);

  const [searchText, setSearchText] = useState("");
  const [tableData, setTableData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 25,
    pageSizeOptions: [10, 25, 50, 100],
    showSizeChanger: true,
    total: 0,
  });

  const { rowSelection, handleRowSelectionChange } = useRowSelection();

  const loadData = () => {
    const full = sourceData;

    const filtered = searchText?.trim()
      ? full.filter((r) =>
          String(r?.eid ?? "").toLowerCase().includes(searchText.toLowerCase())
        )
      : full;

    const total = filtered.length;
    const start = (pagination.current - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;

    setTableData(filtered.slice(start, end));
    setTotalCount(total);
    setPagination((p) => ({ ...p, total }));
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, pagination.current, pagination.pageSize]);

  const onPaginationChange = (next) => {
    setPagination((prev) => ({
      ...prev,
      current: next.current,
      pageSize: next.pageSize,
    }));
  };

  const rangeLabel = (() => {
    const start = totalCount === 0 ? 0 : (pagination.current - 1) * pagination.pageSize + 1;
    const end = Math.min(totalCount, pagination.current * pagination.pageSize);
    return `${start}-${end} / ${totalCount}`;
  })();

  const actionOptions = [
    { label: "Actions", value: "" },
    { label: "Profile Download", value: "profile_download" },
    { label: "Swap carrier", value: "swap_carrier" },
    { label: "Delete", value: "delete" },
  ];

  const onAction = (val) => {
    if (!val) return;
    const selectedRowIds = Object.keys(rowSelection || {});
    console.log("Action:", val, "Selected row ids:", selectedRowIds);
  };

  const pageCount = Math.max(1, Math.ceil(totalCount / pagination.pageSize));

  return (
    <Container>
      <Flex direction="vertical" gap="sm" style={{ padding: 16 }}>
        {/* Toolbar row like expected UI */}
        <Flex direction="horizontal" align="center" justify="space-between" gap="sm">
          {/* Left: Search + Filters */}
          <Flex direction="horizontal" align="center" gap="sm">
            <Input
              placeholder="EID"
              value={searchText}
              onChange={(e) => {
                setPagination((p) => ({ ...p, current: 1 }));
                setSearchText(e.target.value);
              }}
              style={{ width: 280 }}
            />
            <Button kind="secondary" onClick={() => console.log("open filters")}>
              Filters
            </Button>
          </Flex>

          {/* Middle: Actions dropdown */}
          <div style={{ minWidth: 220 }}>
            <Select value="" options={actionOptions} onChange={onAction} />
          </div>

          {/* Right: pagination controls (top-right) */}
          <Flex direction="horizontal" align="center" gap="sm">
            <div style={{ fontSize: 12, opacity: 0.8 }}>{rangeLabel}</div>

            <Select
              value={String(pagination.current)}
              options={Array.from({ length: pageCount }, (_, i) => ({
                label: String(i + 1),
                value: String(i + 1),
              }))}
              onChange={(v) => setPagination((p) => ({ ...p, current: Number(v) }))}
            />

            <Select
              value={String(pagination.pageSize)}
              options={pagination.pageSizeOptions.map((n) => ({
                label: String(n),
                value: String(n),
              }))}
              onChange={(v) =>
                setPagination((p) => ({ ...p, pageSize: Number(v), current: 1 }))
              }
            />
          </Flex>
        </Flex>

        {/* Table */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8 }}>
          <Table
            id="esimInventoryTable"
            data={tableData}
            columns={columns}
            rowSelection={rowSelection}
            onRowSelectionChange={handleRowSelectionChange}
            resizableColumns
            enableSettings={false}
            pagination={pagination}
            onPaginationChange={onPaginationChange}
          />
        </div>
      </Flex>
    </Container>
  );
}
