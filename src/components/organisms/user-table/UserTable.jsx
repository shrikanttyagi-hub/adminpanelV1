import React, { useState } from 'react'
import Pagination from '@/components/molecules/pagination/pagination';
import TableHeader from '@/components/molecules/table-header/TableHeader';
import TableBody from '@/components/molecules/table-body/TableBody';
import SearchBar from '@/components/molecules/searchBar/SearchBar';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  createColumnHelper,
  getFilteredRowModel,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper();

const UserTable = ({ data }) => {
  const [columnVisibility, setColumnVisibility] = useState({ phone: true });
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = [
    columnHelper.accessor("id", {
      header: "ID",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("name", {
      header: "Name",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("phone", {
      header: "Phone",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("country", {
      header: "Country",
      cell: (info) => info.getValue(),
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility,
      globalFilter, // 👈 include filter in state
    },
    globalFilterFn: (row, _columnId, filterValue) => {
      if (!filterValue) return true;
      const search = filterValue.toLowerCase();
      return (
        row.original.name.toLowerCase().includes(search) ||
        row.original.email.toLowerCase().includes(search)
      );
    },
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(), // 👈 this applies filtering
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div>
      <SearchBar
        value={globalFilter ?? ""}
        onChange={setGlobalFilter}
        placeholder="Search name or email..."
        />

      <table className="min-w-full bg-white">
        <TableHeader table={table} />
        <TableBody table={table} />
      </table>

      <Pagination table={table} />
    </div>
  );
};

export default UserTable;
