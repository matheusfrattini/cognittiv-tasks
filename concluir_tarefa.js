const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const idDaTarefa = 1 // 👈 Verifique no seu console qual o ID da tarefa que você quer concluir

  console.log(`🚀 Atualizando a tarefa de ID ${idDaTarefa}...`);

  const tarefaAtualizada = await prisma.task.update({
    where: {
      id: idDaTarefa
    },
    data: {
      status: "concluído"
    }
  })

  console.log("✅ Tarefa atualizada com sucesso:");
  console.log(`- Título: ${tarefaAtualizada.title}`);
  console.log(`- Novo Status: ${tarefaAtualizada.status}`);
}

main()
  .catch((e) => {
    if (e.code === 'P2025') {
      console.error("❌ Erro: Não encontrei nenhuma tarefa com esse ID.");
    } else {
      console.error("❌ Erro inesperado:", e.message);
    }
  })
  .finally(async () => await prisma.$disconnect())