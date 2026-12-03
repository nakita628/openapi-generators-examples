import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SupportAskRequestSchema, SupportAskResponseSchema } from '../components'

const t = initTRPC.create()

export const supportRouter = t.router({
  postSupportAsk: t.procedure
    .input(Schema.toStandardSchemaV1(SupportAskRequestSchema))
    .output(Schema.toStandardSchemaV1(SupportAskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
