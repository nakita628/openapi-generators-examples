import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const devListUsersRouter = t.router({
  getDevListUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              direct_admins: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The email of the dev admin user.\n',
                        }),
                      ),
                      realm_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The URL of the dev admin user's organization.\n",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['email', 'realm_url'].includes(key)),
                    ),
                  ),
                ).annotate({
                  description: 'A list of administrators in the development server.\n',
                }),
              ),
              direct_users: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The email of the dev user.\n' }),
                      ),
                      realm_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The URL of the dev user's organization.\n",
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['email', 'realm_url'].includes(key)),
                    ),
                  ),
                ).annotate({
                  description: 'A list of non-admin users in the development server.\n',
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
                    'direct_admins',
                    'direct_users',
                  ].includes(key),
                ),
              ),
            )
            .annotate({
              jsonSchemaExamples: [
                {
                  msg: '',
                  result: 'success',
                  direct_admins: [{ email: 'iago@zulip.com', realm_url: 'http://localhost:9991' }],
                  direct_users: [{ email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' }],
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
