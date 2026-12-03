import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenAIProbeBodySchema } from '../components'

const t = initTRPC.create()

export const genaiRouter = t.router({
  getGenaiModels: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenaiRoles: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGenaiProbe: t.procedure
    .input(Schema.toStandardSchemaV1(GenAIProbeBodySchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
