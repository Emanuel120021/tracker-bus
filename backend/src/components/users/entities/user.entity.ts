import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum UserRole {
  admin = 'admin',
  driver = 'driver',
  student = 'student',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'enum', enum: UserRole })
  role: UserRole;

  @Column({ nullable: true }) // <-- PERMITIR VALOR NULO
  route_id: number;

  @Column({ nullable: true }) // <-- PERMITIR VALOR NULO
  stop_id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date; //

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
