import { ReactServiceImplementation } from "../services/react";
import {
  ReactService,
  MethodRequest,
  MethodResponse,
} from "../gen/src/external/react_pb";
import { ConnectRouter, ServiceImpl } from "@connectrpc/connect";

const reactService = new ReactServiceImplementation();

const reactServiceImpl: ServiceImpl<typeof ReactService> = {
  method: async (req: MethodRequest): Promise<MethodResponse> => {
    return reactService.method(req);
  },
};

export default (router: ConnectRouter) =>
  router.service(ReactService, reactServiceImpl);
