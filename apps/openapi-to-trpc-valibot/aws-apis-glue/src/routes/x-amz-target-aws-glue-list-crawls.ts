import { initTRPC, TRPCError } from '@trpc/server'
import { ListCrawlsRequestSchema, ListCrawlsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCrawlsRouter = t.router({
  postXAmzTargetAWSGlueListCrawls: t.procedure
    .input(ListCrawlsRequestSchema)
    .output(ListCrawlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
