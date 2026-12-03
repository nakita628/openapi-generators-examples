import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

const t = initTRPC.create()

export const usergroupsListRouter = t.router({
  getUsergroupsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_users: Schema.optionalKey(Schema.Boolean),
          token: Schema.String,
          include_count: Schema.optionalKey(Schema.Boolean),
          include_disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ ok: DefsOkTrueSchema, usergroups: Schema.Array(ObjsSubteamSchema) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'usergroups'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from usergroups.list method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
