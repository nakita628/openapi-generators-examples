import { initTRPC } from '@trpc/server'
import { metastoreV1IndexServiceRouter } from './metastore-v1-index-service'

const t = initTRPC.create()

export const appRouter = t.router({ metastoreV1IndexService: metastoreV1IndexServiceRouter })
