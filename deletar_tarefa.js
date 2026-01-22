const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const idParaRemover = 1 

  console.log(`🗑️ Removendo tarefa de ID ${idParaRemover}...`);

  const tarefaRemovida = await prisma.task.delete({
    where: {
      id: idParaRemover
    }
  })

  console.log(`✅ Sucesso! A tarefa "${tarefaRemovida.title}" foi excluída.`);
}

main()
  .catch((e) => {
    if (e.code === 'P2025') {
      console.error("❌ Erro: Não encontrei nenhuma tarefa com este ID para deletar.");
    } else {
      console.error("❌ Erro ao deletar:", e.message);
    }
  })
  .finally(async () => await prisma.$disconnect())