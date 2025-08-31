import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(@InjectRepository(Todo) private repo: Repository<Todo>) {}

  findAll() {
    return this.repo.find();
  }

  async create(dto: CreateTodoDto) {
    const t = this.repo.create(dto as any);
    return this.repo.save(t);
  }

  async update(id: number, dto: UpdateTodoDto) {
    const t = await this.repo.findOneBy({ id });
    if (!t) throw new NotFoundException('Todo not found');
    Object.assign(t, dto);
    return this.repo.save(t);
  }

  async remove(id: number) {
    return this.repo.delete(id);
  }
}
