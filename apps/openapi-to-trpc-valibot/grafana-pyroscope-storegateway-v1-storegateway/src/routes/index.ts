import { initTRPC } from '@trpc/server'
import { storegatewayV1StoreGatewayServiceRouter } from './storegateway-v1-store-gateway-service'

const t = initTRPC.create()

export const appRouter = t.router({
  storegatewayV1StoreGatewayService: storegatewayV1StoreGatewayServiceRouter,
})
