import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RegistrationRow = {
  id: number;
  name: string;
  email: string;
  mobile: string;
  collegeId: string | null;
  graduationType: string | null;
  selectedEvents: unknown;
  teamDetails: unknown;
  totalAmount: number;
  registrationToken: string;
  paymentVerified: boolean;
  paymentReceipt: string;
  createdAt: Date;
  updatedAt: Date;
};

function parseStoredJson(value: unknown, fallback: unknown) {
  if (value == null) return fallback;
  if (typeof value !== "string") return value;
  try { return JSON.parse(value); } catch { return fallback; }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(searchParams.get("limit") || "10", 10) || 10));
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const requestedSort = searchParams.get("sortBy") || "createdAt";
    const sortBy = ["createdAt", "updatedAt", "name", "email", "totalAmount"].includes(requestedSort) ? requestedSort : "createdAt";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";

    const where: Record<string, unknown> = {};
    if (search) where.OR = ["name", "email", "mobile", "collegeId", "registrationToken"].map((field) => ({ [field]: { contains: search, mode: "insensitive" } }));
    if (status === "verified") where.paymentVerified = true;
    if (status === "pending") where.paymentVerified = false;

    const total: number = await prisma.registration.count({ where });
    const registrations: RegistrationRow[] = await prisma.registration.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, name: true, email: true, mobile: true, collegeId: true,
        graduationType: true, selectedEvents: true, teamDetails: true,
        totalAmount: true, registrationToken: true, paymentVerified: true,
        paymentReceipt: true, createdAt: true, updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: registrations.map((reg) => ({
        ...reg,
        selectedEvents: parseStoredJson(reg.selectedEvents, []),
        teamDetails: parseStoredJson(reg.teamDetails, null),
        createdAt: reg.createdAt.toISOString(),
        updatedAt: reg.updatedAt.toISOString(),
      })),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Error fetching registrations:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch registrations" }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json(
    { success: false, message: "Interaction 2027 registration is not open yet." },
    { status: 503 },
  );
}
