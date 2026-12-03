import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This param requires an api key in the request header\nor it will be ignored',
              }),
            ),
            approved: Schema.optionalKey(Schema.Boolean),
            email: Schema.String,
            external_ids: Schema.optionalKey(Schema.Struct({})),
            name: Schema.String,
            password: Schema.String,
            'user_fields[1]': Schema.optionalKey(Schema.Boolean),
            username: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'active',
                'approved',
                'email',
                'external_ids',
                'name',
                'password',
                'user_fields[1]',
                'username',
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
            active: Schema.Boolean,
            message: Schema.String,
            success: Schema.Boolean,
            user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['active', 'message', 'success', 'user_id'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
