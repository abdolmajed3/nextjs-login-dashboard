"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Bell, User } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/app/_components/ui/card";
import { Button } from "@/app/_components/ui/button";
import { FetchedUser } from "@/app/types";

const StatsCard = ({
  title,
  value,
  trend,
}: {
  title: string;
  value: string;
  trend: string;
}) => (
  <Card>
    <div className="p-6">
      <div className="flex items-center justify-between space-y-0 pb-2">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <div className="text-green-500 text-xs font-bold bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
          {trend}
        </div>
      </div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  </Card>
);

export default function DashboardPage() {
  const router = useRouter();
  const [users, setUsers] = useState<FetchedUser[]>([]);
  const [loading, setLoading] = useState(true);

  // check is user logged in or not
  useEffect(() => {
    const session = localStorage.getItem("user_session");
    if (!session) {
      router.push("/login");
    }
  }, [router]);

  // fetching data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data.slice(0, 6));
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    };

    // fetching data only when user loged in
    if (localStorage.getItem("user_session")) {
      fetchData();
    }
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Overview of your team members.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Bell size={18} className="mr-2" /> Notifications
          </Button>
          <Button>
            <User size={18} className="mr-2" /> Add Member
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard title="Total Users" value="1,234" trend="+12%" />
        <StatsCard title="Active Now" value="321" trend="+4%" />
        <StatsCard title="Revenue" value="$45.2k" trend="+8%" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader
            title="Team Members"
            description="Fetched from jsonplaceholder.typicode.com API"
          />
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-4 animate-pulse"
                  >
                    <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-[250px] bg-slate-200 dark:bg-slate-800 rounded"></div>
                      <div className="h-4 w-[200px] bg-slate-200 dark:bg-slate-800 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Email</th>
                      <th className="px-6 py-3">Company</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium">{user.name}</td>
                        <td className="px-6 py-4 text-slate-500">
                          {user.email}
                        </td>
                        <td className="px-6 py-4">{user.company.name}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
