import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const users = [
    { username: 'admin', password: process.env.ADMIN_PASSWORD, role: 'ADMIN' },
    { username: 'user', password: process.env.USER_PASSWORD, role: 'USER' }
  ];

  for (const user of users) {
    const existing = await prisma.user.findUnique({
      where: { username: user.username }
    });

    if (!existing) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password ? user.password : "1234789", salt);

      await prisma.user.create({
        data: {
          username: user.username,
          password: hashedPassword,
          role: user.role
        }
      });

      console.log(`Usuário ${user.username} criado com sucesso!`);
    } else {
      console.log(`Usuário ${user.username} já existe, pulando...`);
    }
  }

  console.log('Criação de usuários finalizada!');
}

main()
  .catch(e => {
    console.error('Erro na criação de usuários:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
