import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const audioLabelsRouter = t.router({
  getAudioLabels: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
