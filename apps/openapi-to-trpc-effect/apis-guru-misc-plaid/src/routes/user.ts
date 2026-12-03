import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserCreateRequestSchema, UserCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
