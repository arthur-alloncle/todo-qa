import { Entity, ManyToOne, PrimaryKey, Property } from "@mikro-orm/core";
import { Category } from "./category.entity.js";
import { Status } from "./status.entity.js";
import { Priority } from "./priority.entity.js";

@Entity()
export class Task {
  @PrimaryKey()
  id!: number;

  @Property()
  title!: string;

  @Property()
  description!: string;

  @ManyToOne({ deleteRule: "no action", updateRule: "no action" })
  category!: Category;

  @ManyToOne({ deleteRule: "no action", updateRule: "no action" })
  status!: Status;

  @ManyToOne({ deleteRule: "no action", updateRule: "no action" })
  priority!: Priority;

  @Property()
  created_at = new Date();

  @Property({ onUpdate: () => new Date() })
  updated_at = new Date();
}
