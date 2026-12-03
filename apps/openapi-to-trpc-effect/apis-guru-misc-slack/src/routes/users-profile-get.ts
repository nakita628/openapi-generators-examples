import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileGetRouter = t.router({
  getUsersProfileGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          include_labels: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from users.profile.get method',
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
