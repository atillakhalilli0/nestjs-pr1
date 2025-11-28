import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoModule } from './modules/mongo/mongo.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';
import { MailModule } from './modules/mail/mail.module';
import { RedisModule } from './modules/redis/redis.module';
import { KafkaModule } from './modules/kafka/kafka.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './ormconfig';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      process.env.MONGO_URI ||
        'mongodb+srv://atilla_db_user:XfscNFgMiujssyUm@project1.ny9yw9r.mongodb.net/?appName=Project1',
    ),
    AuthModule,
    UsersModule,
    MongoModule,
    MailModule,
    RedisModule,
    KafkaModule,
    TypeOrmModule.forRoot(typeOrmConfig),
  ],
})
export class AppModule {}
