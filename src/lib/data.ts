export type Asset = {
  id: string;
  name: string;
  type: string;
  department: string;
  status: string;
};

export type MaintenanceLog = {
  id: string;
  assetId: string;
  title: string;
  date: string;
  performedBy: string;
  outcome: string;
};

export const mockAssets: Asset[] = [
  {
    id: "1",
    name: "MacBook Pro M2",
    type: "Hardware",
    department: "IT",
    status: "Active",
  },
  {
    id: "2",
    name: "Company Van",
    type: "Vehicle",
    department: "Operations",
    status: "Under Maintenance",
  },
  {
    id: "3",
    name: "Adobe CC License",
    type: "Software",
    department: "Sales",
    status: "Active",
  },
];

export const mockLogs: MaintenanceLog[] = [
  {
    id: "101",
    assetId: "1",
    title: "Screen Replacement",
    date: "2024-02-10",
    performedBy: "IT Support",
    outcome: "Resolved",
  },
  {
    id: "102",
    assetId: "2",
    title: "Oil Change",
    date: "2024-02-20",
    performedBy: "Auto Shop",
    outcome: "Resolved",
  },
];
