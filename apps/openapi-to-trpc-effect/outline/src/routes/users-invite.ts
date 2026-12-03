import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InviteSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersInviteRouter = t.router({
  postUsersInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invites: Schema.Array(InviteSchema),
          suppressEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              sent: Schema.optionalKey(Schema.Array(InviteSchema)),
              users: Schema.optionalKey(Schema.Array(UserSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
