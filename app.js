const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("🚀 Iniciando operação no banco de dados...")

  // Criando o departamento e as tarefas ao mesmo tempo
  const depto = await prisma.department.create({
    data: {
      name: "Administrativo Cognittiv " + Date.now(), // Usamos Date.now() para evitar erro de nome repetido
      tasks: {
        create: [
          { title: "Relatório Mensal de Janeiro" },
          { title: "Organizar Documentação de Software" }
        ]
      }
    },
    include: {
      tasks: true // Isso faz o Prisma trazer as tarefas criadas junto no resultado
    }
  })

  console.log("✅ Sucesso! Veja o resultado abaixo:")
  console.dir(depto, { depth: null })
}

main()
  .catch((e) => {
    console.error("❌ Erro encontrado:", e.message)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })