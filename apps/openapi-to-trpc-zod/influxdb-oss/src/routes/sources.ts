import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(z.object({ org: z.string().exactOptional() }))
    .output(SourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(SourceSchema)
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceID: t.procedure
    .input(z.object({ sourceID: z.string() }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSourceID: t.procedure.input(z.object({ sourceID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesSourceID: t.procedure
    .input(
      z.object({
        sourceID: z.string(),
        links: z
          .object({
            self: z.string().exactOptional(),
            query: z.string().exactOptional(),
            health: z.string().exactOptional(),
            buckets: z.string().exactOptional(),
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['v1', 'v2', 'self']).exactOptional(),
        url: z.url().exactOptional(),
        insecureSkipVerify: z.boolean().exactOptional(),
        telegraf: z.string().exactOptional(),
        token: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        sharedSecret: z.string().exactOptional(),
        metaUrl: z.url().exactOptional(),
        defaultRP: z.string().exactOptional(),
        languages: z
          .array(z.enum(['flux', 'influxql']))
          .meta({ readOnly: true })
          .exactOptional(),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDHealth: t.procedure
    .input(z.object({ sourceID: z.string() }))
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDBuckets: t.procedure
    .input(z.object({ sourceID: z.string(), org: z.string().exactOptional() }))
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
