import { ConnectRouter, ServiceImpl } from "@connectrpc/connect";
import { Service1 } from "../gen/src/internal/service1_pb";
import { Service1Implementation } from "../services/service1";

const service1 = new Service1Implementation();

const service1Impl: ServiceImpl<typeof Service1> = {
  method1: async (req) => {
    return service1.method1(req);
  },
};

export default (router: ConnectRouter) =>
  router.service(Service1, service1Impl);
