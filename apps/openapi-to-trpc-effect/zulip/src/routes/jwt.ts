import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../components'

const t = initTRPC.create()

export const jwtRouter = t.router({
  postJwtFetchApiKey: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              api_key: Schema.String.annotate({
                description:
                  'The API key that can be used to authenticate as the requested user.\n',
              }),
              email: Schema.String.annotate({
                description: 'The email address of the user who owns the API key.\n',
              }),
              user: Schema.optionalKey(
                (() => {
                  const M0 = UserBaseSchema
                  const M1 = Schema.StructWithRest(
                    Schema.Struct({
                      user_id: Schema.optionalKey(Schema.Unknown),
                      delivery_email: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      email: Schema.optionalKey(Schema.Unknown),
                      full_name: Schema.optionalKey(Schema.Unknown),
                      date_joined: Schema.optionalKey(Schema.Unknown),
                      is_active: Schema.optionalKey(Schema.Unknown),
                      is_owner: Schema.optionalKey(Schema.Unknown),
                      is_admin: Schema.optionalKey(Schema.Unknown),
                      is_guest: Schema.optionalKey(Schema.Unknown),
                      is_bot: Schema.optionalKey(Schema.Unknown),
                      bot_type: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      bot_owner_id: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      role: Schema.optionalKey(Schema.Unknown),
                      timezone: Schema.optionalKey(Schema.Unknown),
                      avatar_url: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                      avatar_version: Schema.optionalKey(Schema.Unknown),
                      is_imported_stub: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'user_id',
                          'delivery_email',
                          'email',
                          'full_name',
                          'date_joined',
                          'is_active',
                          'is_owner',
                          'is_admin',
                          'is_guest',
                          'is_bot',
                          'bot_type',
                          'bot_owner_id',
                          'role',
                          'timezone',
                          'avatar_url',
                          'avatar_version',
                          'is_imported_stub',
                        ].includes(key),
                      ),
                    ),
                  )
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })().annotate({
                  description:
                    'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'result',
                    'msg',
                    'ignored_parameters_unsupported',
                    'api_key',
                    'email',
                    'user',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
                  email: 'hamlet@zulip.com',
                  msg: '',
                  result: 'success',
                },
              ],
            })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
