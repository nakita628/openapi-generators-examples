import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(UserResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
