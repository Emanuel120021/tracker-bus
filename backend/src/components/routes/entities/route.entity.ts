// src/components/routes/entities/route.entity.ts

import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'routes' }) // Mapeia para a tabela 'routes'
export class Route {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) // O nome da rota deve ser único para evitar duplicatas
  name: string;

  @Column({ type: 'text', nullable: true }) // Uma descrição opcional
  description: string;

  @Column({ name: 'is_active', default: true }) // Por padrão, uma rota já nasce ativa
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Aqui no futuro a gente vai adicionar as relações com Paradas (Stops) e Usuários (Users)
  // Ex: @OneToMany(() => RouteStop, (routeStop) => routeStop.route)
  // routeStops: RouteStop[];
}
