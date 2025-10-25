import { create } from "@bufbuild/protobuf";
import { Method2RequestSchema, Method2ResponseSchema } from "../gen/src/internal/service2_pb";
import type { Method2Request, Method2Response } from "../gen/src/internal/service2_pb";

export class Service2Implementation {
  async method2(request: Method2Request): Promise<Method2Response> {
    // 비즈니스 로직 구현
    console.log(`Service2.Method2 called with id: ${request.id}`);
    
    const response = create(Method2ResponseSchema, {
      id: request.id,
      name: "John Doe",
    });
    
    return response;
  }
}
