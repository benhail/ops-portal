import prisma from "../src/lib/prisma";

async function main() {
  await prisma.comment.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "Benhail Acosta",
      email: "benhail@example.com",
      role: "ADMIN",
    },
  });

  const agent = await prisma.user.create({
    data: {
      name: "María Rodríguez",
      email: "maria@example.com",
      role: "AGENT",
    },
  });

  const requester = await prisma.user.create({
    data: {
      name: "Carlos Gómez",
      email: "carlos@example.com",
      role: "REQUESTER",
    },
  });

  const ticket1 = await prisma.ticket.create({
    data: {
      title: "VPN access for finance analyst",
      description: "Provision secure access for remote work.",
      status: "OPEN",
      priority: "HIGH",
      requesterId: requester.id,
      assigneeId: agent.id,
    },
  });

  const ticket2 = await prisma.ticket.create({
    data: {
      title: "Update warehouse barcode scanners",
      description: "Firmware update required in plant B.",
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      requesterId: admin.id,
      assigneeId: agent.id,
    },
  });

  const ticket3 = await prisma.ticket.create({
    data: {
      title: "Reset password for payroll portal",
      description: "User locked out after MFA reset.",
      status: "RESOLVED",
      priority: "LOW",
      requesterId: requester.id,
    },
  });

  await prisma.comment.createMany({
    data: [
      {
        body: "Initial intake completed and routed to infrastructure.",
        ticketId: ticket1.id,
        authorId: agent.id,
      },
      {
        body: "Firmware package validated. Deployment window scheduled.",
        ticketId: ticket2.id,
        authorId: agent.id,
      },
      {
        body: "Password reset completed successfully.",
        ticketId: ticket3.id,
        authorId: admin.id,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });