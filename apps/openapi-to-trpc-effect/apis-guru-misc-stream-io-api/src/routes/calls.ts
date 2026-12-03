import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCallTokenRequestSchema, GetCallTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  postCalls: t.procedure
    .input(Schema.toStandardSchemaV1(GetCallTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCallTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallId: t.procedure
    .input(Schema.toStandardSchemaV1(GetCallTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCallTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
