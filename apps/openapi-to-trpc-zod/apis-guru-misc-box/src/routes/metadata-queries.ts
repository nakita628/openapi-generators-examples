import { initTRPC, TRPCError } from '@trpc/server'
import { MetadataQueryResultsSchema, MetadataQuerySchema } from '../components'

const t = initTRPC.create()

export const metadataQueriesRouter = t.router({
  postMetadataQueriesExecuteRead: t.procedure
    .input(MetadataQuerySchema)
    .output(MetadataQueryResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
