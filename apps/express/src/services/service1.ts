import { create } from "@bufbuild/protobuf";
import { Method1RequestSchema, Method1ResponseSchema } from "../gen/src/internal/service1_pb";
import { MyType } from "../gen/src/shared/type_pb";
import type { Method1Request, Method1Response } from "../gen/src/internal/service1_pb";

export class Service1Implementation {
  async method1(request: Method1Request): Promise<Method1Response> {
    // 비즈니스 로직 구현
    console.log(`Service1.Method1 called with id: ${request.id}`);
    
    const response = create(Method1ResponseSchema, {
      id: request.id,
      age: "25",
      type: MyType.ONE,
    });
    
    return response;
  }
}
