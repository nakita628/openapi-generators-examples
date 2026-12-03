import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

const t = initTRPC.create()

export const edgeConfigRouter = t.router({
  getEdgeConfig: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.optional(v.string()),
          domain: v.optional(v.string()),
          id: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          recordType: v.optional(
            v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ),
          sizeInBytes: v.number(),
          ttl: v.optional(v.number()),
          type: v.optional(v.picklist(['record', 'record-sys'])),
          value: v.optional(v.string()),
        }),
        v.description('List of all edge configs.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfig: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        items: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key)),
            ),
          ),
        ),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.optional(v.boolean()),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.optional(v.number()),
          deploymentId: v.optional(v.string()),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.optional(v.string()),
          integrationId: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          sizeInBytes: v.number(),
          startedAt: v.optional(v.number()),
          status: v.optional(v.picklist(['registered', 'running', 'completed'])),
          updatedAt: v.optional(v.number()),
        }),
        v.description('An Edge Config'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigId: t.procedure
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          createdAt: v.optional(v.nullable(v.number())),
          creator: v.optional(v.string()),
          domain: v.optional(v.string()),
          id: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          recordType: v.optional(
            v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          ),
          sizeInBytes: v.number(),
          ttl: v.optional(v.number()),
          type: v.optional(v.picklist(['record', 'record-sys'])),
          value: v.optional(v.string()),
        }),
        v.description('The EdgeConfig.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeConfigEdgeConfigId: t.procedure
    .input(
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
      }),
    )
    .output(
      v.pipe(
        v.object({
          blocking: v.optional(v.boolean()),
          completedAt: v.optional(v.number()),
          conclusion: v.optional(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
          ),
          createdAt: v.optional(v.number()),
          deploymentId: v.optional(v.string()),
          detailsUrl: v.optional(v.string()),
          externalId: v.optional(v.string()),
          id: v.optional(v.string()),
          integrationId: v.optional(v.string()),
          itemCount: v.number(),
          name: v.optional(v.string()),
          output: v.optional(
            v.partial(
              v.object({
                metrics: v.object({
                  CLS: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  FCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  LCP: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  TBT: v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                  virtualExperienceScore: v.optional(
                    v.object({
                      previousValue: v.optional(v.number()),
                      source: v.literal('web-vitals'),
                      value: v.nullable(v.number()),
                    }),
                  ),
                }),
              }),
            ),
          ),
          path: v.optional(v.string()),
          rerequestable: v.optional(v.boolean()),
          sizeInBytes: v.number(),
          startedAt: v.optional(v.number()),
          status: v.optional(v.picklist(['registered', 'running', 'completed'])),
          updatedAt: v.optional(v.number()),
        }),
        v.description('An Edge Config'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigId: t.procedure
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey: t.procedure
    .input(
      v.object({
        edgeConfigId: v.string(),
        edgeConfigItemKey: v.string(),
        teamId: v.optional(v.string()),
      }),
    )
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItems: t.procedure
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEdgeConfigEdgeConfigIdItems: t.procedure
    .input(
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        items: v.array(
          v.union([
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
              value: v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            }),
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.literal('delete'),
            }),
          ]),
        ),
      }),
    )
    .output(v.object({ status: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfigEdgeConfigIdToken: t.procedure
    .input(
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        label: v.pipe(v.string(), v.maxCodePoints(52)),
      }),
    )
    .output(v.object({ id: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokenToken: t.procedure
    .input(
      v.object({ edgeConfigId: v.string(), token: v.string(), teamId: v.optional(v.string()) }),
    )
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(
      v.object({
        edgeConfigId: v.string(),
        teamId: v.optional(v.string()),
        tokens: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
