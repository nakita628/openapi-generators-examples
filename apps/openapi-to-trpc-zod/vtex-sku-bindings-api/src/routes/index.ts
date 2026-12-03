import { initTRPC } from '@trpc/server'
import { catalogRouter } from './catalog'
import { skuBindingRouter } from './sku-binding'

const t = initTRPC.create()

export const appRouter = t.router({ catalog: catalogRouter, skuBinding: skuBindingRouter })
