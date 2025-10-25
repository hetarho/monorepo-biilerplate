import { createClient } from "@connectrpc/connect";
import { 
  Method1Request as Service1Method1Request,
  Method1Response as Service1Method1Response,
  Service1 as Service1Service,
} from "../gen/src/internal/service1_pb";
import { 
  Method2Request as Service2Method2Request,
  Method2Response as Service2Method2Response,
  Service2 as Service2Service,
} from "../gen/src/internal/service2_pb";
import { createConnectTransport } from "@connectrpc/connect-node";

const EXPRESS_SERVICE_URL = process.env.EXPRESS_SERVICE_URL || "http://localhost:3002";

export class ExpressClient {
  private readonly service1Client: ReturnType<typeof createClient<typeof Service1Service>>;
  private readonly service2Client: ReturnType<typeof createClient<typeof Service2Service>>;

  constructor(serviceUrl: string = EXPRESS_SERVICE_URL) {
    const transport = createConnectTransport({
      baseUrl: serviceUrl,
      httpVersion: '1.1',
    });

    this.service1Client = createClient(Service1Service, transport);
    this.service2Client = createClient(Service2Service, transport);
  }

  async callService1Method1(request: Service1Method1Request): Promise<Service1Method1Response> {
    return await this.service1Client.method1(request);
  }

  async callService2Method2(request: Service2Method2Request): Promise<Service2Method2Response> {
    return await this.service2Client.method2(request);
  }
}