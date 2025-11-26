import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

@Entity()
export class Priority {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;

  @Property()
  created_at = new Date();

  @Property({ onUpdate: () => new Date() })
  updated_at = new Date();
}
