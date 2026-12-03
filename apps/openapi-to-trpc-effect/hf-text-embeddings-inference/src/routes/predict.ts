import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PredictRequestSchema, PredictResponseSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  postPredict: t.procedure
    .input(Schema.toStandardSchemaV1(PredictRequestSchema))
    .output(Schema.toStandardSchemaV1(PredictResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
