import { ConnectRouter, ServiceImpl } from "@connectrpc/connect";
import { Service2 } from "../gen/src/internal/service2_pb";
import { Service2Implementation } from "../services/service2";

const service2 = new Service2Implementation();

const service2Impl: ServiceImpl<typeof Service2> = {
  method2: async (req) => {
    return service2.method2(req);
  },
};

export default (router: ConnectRouter) =>
  router.service(Service2, service2Impl);
