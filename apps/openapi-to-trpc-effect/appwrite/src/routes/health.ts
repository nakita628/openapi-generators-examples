import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  HealthAntivirusSchema,
  HealthCertificateSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthTimeSchema,
} from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(Schema.toStandardSchemaV1(HealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthAntiVirus: t.procedure
    .output(Schema.toStandardSchemaV1(HealthAntivirusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthCache: t.procedure.output(Schema.toStandardSchemaV1(HealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(HealthCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDb: t.procedure.output(Schema.toStandardSchemaV1(HealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthPubsub: t.procedure.output(Schema.toStandardSchemaV1(HealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthQueueBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('database_db_main'))),
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueDeletes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueFailedName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Literals([
            'v1-database',
            'v1-deletes',
            'v1-audits',
            'v1-mails',
            'v1-functions',
            'v1-stats-resources',
            'v1-stats-usage',
            'v1-webhooks',
            'v1-certificates',
            'v1-builds',
            'v1-messaging',
            'v1-migrations',
          ]),
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMessaging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueStatsResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueStatsUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthQueueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthStorage: t.procedure.output(Schema.toStandardSchemaV1(HealthStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthStorageLocal: t.procedure
    .output(Schema.toStandardSchemaV1(HealthStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthTime: t.procedure.output(Schema.toStandardSchemaV1(HealthTimeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
