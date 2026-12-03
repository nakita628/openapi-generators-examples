import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRemoveUserRouter = t.router({
  postGroupsRemoveUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the group',
          }),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the user to remove from the group',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ groups: Schema.optionalKey(Schema.Array(GroupSchema)) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
