import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...");

  await prisma.food.createMany({
    data: [
      {
        nome: "Hambúrguer Artesanal",
        descricao: "Pão brioche, carne 180g e queijo cheddar",
        preco: 32.5,
        categoria: "Lanche",
        available: true,
      },
      {
        nome: "Pizza Margherita",
        descricao: "Molho de tomate, mussarela e manjericão",
        preco: 48.0,
        categoria: "Pizza",
        available: true,
      },
      {
        nome: "Lasanha Bolonhesa",
        descricao: "Massa fresca com molho bolonhesa",
        preco: 42.0,
        categoria: "Prato Principal",
        available: true,
      },
      {
        nome: "Salada Caesar",
        descricao: "Alface, frango grelhado e molho caesar",
        preco: 29.9,
        categoria: "Salada",
        available: true,
      },
      {
        nome: "Brownie de Chocolate",
        descricao: "Brownie com chocolate meio amargo",
        preco: 14.0,
        categoria: "Sobremesa",
        available: true,
      },
    ],
  });

  console.log("✅ Seed concluído!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
