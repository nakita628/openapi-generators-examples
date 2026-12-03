import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            email: Schema.String,
            password: Schema.String,
            username: Schema.String,
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This param requires an admin api key in the request\nheader or it will be ignored',
              }),
            ),
            approved: Schema.optionalKey(Schema.Boolean),
            user_fields: Schema.optionalKey(
              Schema.Struct({ '1': Schema.optionalKey(Schema.Boolean) }),
            ),
            external_ids: Schema.optionalKey(Schema.Struct({})),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'email',
                'password',
                'username',
                'active',
                'approved',
                'user_fields',
                'external_ids',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            success: Schema.Boolean,
            active: Schema.Boolean,
            message: Schema.String,
            user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['success', 'active', 'message', 'user_id'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
