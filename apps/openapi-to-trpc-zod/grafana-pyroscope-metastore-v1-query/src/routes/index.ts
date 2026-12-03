import { initTRPC } from '@trpc/server'
import { metastoreV1MetadataQueryServiceRouter } from './metastore-v1-metadata-query-service'

const t = initTRPC.create()

export const appRouter = t.router({
  metastoreV1MetadataQueryService: metastoreV1MetadataQueryServiceRouter,
})
