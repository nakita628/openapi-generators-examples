import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetadataQueryResultsSchema, MetadataQuerySchema } from '../components'

const t = initTRPC.create()

export const metadataQueriesRouter = t.router({
  postMetadataQueriesExecuteRead: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataQuerySchema))
    .output(Schema.toStandardSchemaV1(MetadataQueryResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
