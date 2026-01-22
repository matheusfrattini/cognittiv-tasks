const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("🔍 Listando todos os departamentos da Cognittiv...");

  // findMany sem filtro traz TUDO o que existe na tabela
  const todosDepartamentos = await prisma.department.findMany({
    include: {
      tasks: true 
    }
  })

  if (todosDepartamentos.length > 0) {
    todosDepartamentos.forEach(depto => {
      console.log(`\n🏢 Departamento: ${depto.name} (ID: ${depto.id})`);
      
      if (depto.tasks.length > 0) {
        depto.tasks.forEach(task => {
          console.log(`   ✅ [${task.status}] ${task.title} (ID: ${task.id})`);
        });
      } else {
        console.log("   ⚠️ Nenhuma tarefa vinculada.");
      }
    });
  } else {
    console.log("❌ O banco de dados está vazio.");
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())