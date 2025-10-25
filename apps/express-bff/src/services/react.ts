import { create } from "@bufbuild/protobuf";
import { MethodRequestSchema, MethodResponseSchema } from "../gen/src/external/react_pb";
import { Method1RequestSchema as Service1Method1RequestSchema } from "../gen/src/internal/service1_pb";
import { Method2RequestSchema as Service2Method2RequestSchema } from "../gen/src/internal/service2_pb";
import type { MethodRequest, MethodResponse } from "../gen/src/external/react_pb";
import { ExpressClient } from "../clients/expressClient";

export class ReactServiceImplementation {
  private expressClient: ExpressClient;
  
  constructor() {
    this.expressClient = new ExpressClient();
  }
  
  async method(request: MethodRequest): Promise<MethodResponse> {
    console.log(`React.Method called with id: ${request.id}`);
    
    try {
      // Service1 호출
      const service1Request = create(Service1Method1RequestSchema, {
        id: request.id,
      });
      const service1Response = await this.expressClient.callService1Method1(service1Request);
      
      // Service2 호출
      const service2Request = create(Service2Method2RequestSchema, {
        id: request.id,
      });
      const service2Response = await this.expressClient.callService2Method2(service2Request);
      
      // 두 서비스의 응답을 조합
      const response = create(MethodResponseSchema, {
        id: service1Response.id,
        name: service2Response.name,
        age: service1Response.age,
        type: service1Response.type,
      });
      
      return response;
    } catch (error) {
      console.error("Error in React.Method:", error);
      throw error;
    }
  }
}
