import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAuthorizationByUserResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  getAuthorizationUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetAuthorizationByUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
