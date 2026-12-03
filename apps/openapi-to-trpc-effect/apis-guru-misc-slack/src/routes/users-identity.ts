import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersIdentityRouter = t.router({
  getUsersIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Schema for successful response from users.identity method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
