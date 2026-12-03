import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HealthAntivirusSchema,
  HealthCertificateSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthTimeSchema,
} from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthAntiVirus: t.procedure.output(HealthAntivirusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthCache: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthCertificate: t.procedure
    .input(z.object({ domain: z.string().exactOptional() }))
    .output(HealthCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDb: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthPubsub: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthQueueBuilds: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueCertificates: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueDatabases: t.procedure
    .input(
      z.object({
        name: z.string().default('database_db_main').exactOptional(),
        threshold: z.int32().default(5000).exactOptional(),
      }),
    )
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueDeletes: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueFailedName: t.procedure
    .input(
      z.object({
        name: z.enum([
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
        threshold: z.int32().default(5000).exactOptional(),
      }),
    )
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueFunctions: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueLogs: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMails: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMessaging: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueMigrations: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueStatsResources: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueStatsUsage: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthQueueWebhooks: t.procedure
    .input(z.object({ threshold: z.int32().default(5000).exactOptional() }))
    .output(HealthQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthStorage: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthStorageLocal: t.procedure.output(HealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthTime: t.procedure.output(HealthTimeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
