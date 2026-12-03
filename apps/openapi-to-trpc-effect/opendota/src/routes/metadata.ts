import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadata: t.procedure.output(Schema.toStandardSchemaV1(MetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
