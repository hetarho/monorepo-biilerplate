import type { MyType } from "@/shared";

type MyEntity = {
  id: string;
  name: string;
  age: string;
  type: MyType;
};

export function MyEntityUi({ id, name, age, type }: MyEntity) {
  return (
    <div className="flex flex-col gap-2">
      <p>{id}</p>
      <p>{name}</p>
      <p>{age}</p>
      <p>{type}</p>
    </div>
  );
}
