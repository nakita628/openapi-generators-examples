import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetHypeTrainStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const hypetrainRouter = t.router({
  getHypetrainStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetHypeTrainStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
