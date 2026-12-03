import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCrawlsRequestSchema, ListCrawlsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCrawlsRouter = t.router({
  postXAmzTargetAWSGlueListCrawls: t.procedure
    .input(Schema.toStandardSchemaV1(ListCrawlsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListCrawlsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
