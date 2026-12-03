import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(v.partial(v.object({ org: v.string() })))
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
    .input(v.object({ sourceID: v.string() }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSourceID: t.procedure.input(v.object({ sourceID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesSourceID: t.procedure
    .input(
      v.object({
        sourceID: v.string(),
        links: v.optional(
          v.partial(
            v.object({
              self: v.string(),
              query: v.string(),
              health: v.string(),
              buckets: v.string(),
            }),
          ),
        ),
        id: v.optional(v.string()),
        orgID: v.optional(v.string()),
        default: v.optional(v.boolean()),
        name: v.optional(v.string()),
        type: v.optional(v.picklist(['v1', 'v2', 'self'])),
        url: v.optional(v.pipe(v.string(), v.url())),
        insecureSkipVerify: v.optional(v.boolean()),
        telegraf: v.optional(v.string()),
        token: v.optional(v.string()),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
        sharedSecret: v.optional(v.string()),
        metaUrl: v.optional(v.pipe(v.string(), v.url())),
        defaultRP: v.optional(v.string()),
        languages: v.optional(
          v.pipe(v.array(v.picklist(['flux', 'influxql'])), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDHealth: t.procedure
    .input(v.object({ sourceID: v.string() }))
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDBuckets: t.procedure
    .input(v.object({ sourceID: v.string(), org: v.optional(v.string()) }))
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
