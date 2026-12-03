import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataHelloSchema, DataOnboardSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const onboardRouter = t.router({
  getOnboardHello: t.procedure.output(Schema.toStandardSchemaV1(DataHelloSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOnboardComplete: t.procedure
    .input(Schema.toStandardSchemaV1(DataOnboardSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
