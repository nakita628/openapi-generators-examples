import { initTRPC, TRPCError } from '@trpc/server'
import { DataHelloSchema, DataOnboardSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const onboardRouter = t.router({
  getOnboardHello: t.procedure.output(DataHelloSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOnboardComplete: t.procedure
    .input(DataOnboardSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
