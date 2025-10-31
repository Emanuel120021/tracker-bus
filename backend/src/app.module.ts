import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './components/users/users.module';

import { PostgresConfigService } from './services/postgres.config.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { PasswordService } from './services/password.service';
import { RoutesModule } from './components/routes/routes.module';
import { StopsModule } from './components/stops/stops.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useClass: PostgresConfigService,
      inject: [PostgresConfigService],
    }),
    UsersModule,
    RoutesModule,
    StopsModule,
  ],
  controllers: [AppController],
  providers: [AppService, PostgresConfigService],
})
export class AppModule {}
