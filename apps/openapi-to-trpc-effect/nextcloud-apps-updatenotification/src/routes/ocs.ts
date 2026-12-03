import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AppSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          newVersion: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              missing: Schema.Array(AppSchema),
              available: Schema.Array(AppSchema),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          appId: Schema.String,
          version: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              appName: Schema.String,
              content: Schema.String,
              version: Schema.String,
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
