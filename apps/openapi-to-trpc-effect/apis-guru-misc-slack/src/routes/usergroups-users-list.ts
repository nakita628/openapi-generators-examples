import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const usergroupsUsersListRouter = t.router({
  getUsergroupsUsersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          include_disabled: Schema.optionalKey(Schema.Boolean),
          usergroup: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ ok: DefsOkTrueSchema, users: Schema.Array(DefsUserIdSchema) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'users'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from usergroups.users.list method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
