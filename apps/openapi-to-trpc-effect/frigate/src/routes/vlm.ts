import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VLMMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const vlmRouter = t.router({
  getVlmMonitor: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVlmMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(VLMMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVlmMonitor: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
