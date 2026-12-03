import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppPostLoginBodySchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(Schema.toStandardSchemaV1(AppPostLoginBodySchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
