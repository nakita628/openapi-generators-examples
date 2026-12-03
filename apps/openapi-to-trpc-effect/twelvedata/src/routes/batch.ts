import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Advanced200ResponseSchema, AdvancedRequestValueSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Record(Schema.String, AdvancedRequestValueSchema)))
    .output(Schema.toStandardSchemaV1(Advanced200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
