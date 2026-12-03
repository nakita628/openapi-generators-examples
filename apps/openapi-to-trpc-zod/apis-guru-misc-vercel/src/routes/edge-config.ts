import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

const t = initTRPC.create()

export const edgeConfigRouter = t.router({
  getEdgeConfig: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string().exactOptional(),
          domain: z.string().exactOptional(),
          id: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          recordType: z
            .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
            .exactOptional(),
          sizeInBytes: z.number(),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']).exactOptional(),
          value: z.string().exactOptional(),
        })
        .meta({ description: 'List of all edge configs.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfig: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        items: z
          .record(
            z.string(),
            z.xor([
              z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
              z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
            ]),
          )
          .refine((val) => Object.keys(val).every((key) => new RegExp('^[\\\\w-]+$').test(key)))
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean().exactOptional(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number().exactOptional(),
          deploymentId: z.string().exactOptional(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string().exactOptional(),
          integrationId: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          sizeInBytes: z.number(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']).exactOptional(),
          updatedAt: z.number().exactOptional(),
        })
        .meta({ description: 'An Edge Config' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigId: t.procedure
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
    .output(
      z
        .object({
          createdAt: z.number().nullable().exactOptional(),
          creator: z.string().exactOptional(),
          domain: z.string().exactOptional(),
          id: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          recordType: z
            .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
            .exactOptional(),
          sizeInBytes: z.number(),
          ttl: z.number().exactOptional(),
          type: z.enum(['record', 'record-sys']).exactOptional(),
          value: z.string().exactOptional(),
        })
        .meta({ description: 'The EdgeConfig.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeConfigEdgeConfigId: t.procedure
    .input(
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        slug: z
          .string()
          .regex(/^[\\w-]+$/)
          .max(32),
      }),
    )
    .output(
      z
        .object({
          blocking: z.boolean().exactOptional(),
          completedAt: z.number().exactOptional(),
          conclusion: z
            .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
            .exactOptional(),
          createdAt: z.number().exactOptional(),
          deploymentId: z.string().exactOptional(),
          detailsUrl: z.string().exactOptional(),
          externalId: z.string().exactOptional(),
          id: z.string().exactOptional(),
          integrationId: z.string().exactOptional(),
          itemCount: z.number(),
          name: z.string().exactOptional(),
          output: z
            .object({
              metrics: z
                .object({
                  CLS: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  FCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  LCP: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  TBT: z.object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  }),
                  virtualExperienceScore: z
                    .object({
                      previousValue: z.number().exactOptional(),
                      source: z.literal('web-vitals'),
                      value: z.number().nullable(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          path: z.string().exactOptional(),
          rerequestable: z.boolean().exactOptional(),
          sizeInBytes: z.number(),
          startedAt: z.number().exactOptional(),
          status: z.enum(['registered', 'running', 'completed']).exactOptional(),
          updatedAt: z.number().exactOptional(),
        })
        .meta({ description: 'An Edge Config' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigId: t.procedure
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey: t.procedure
    .input(
      z.object({
        edgeConfigId: z.string(),
        edgeConfigItemKey: z.string(),
        teamId: z.string().exactOptional(),
      }),
    )
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItems: t.procedure
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEdgeConfigEdgeConfigIdItems: t.procedure
    .input(
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        items: z.array(
          z.xor([
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.xor([z.literal('create'), z.literal('update'), z.literal('upsert')]),
              value: z.xor([
                z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
                z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
              ]),
            }),
            z.object({
              key: z
                .string()
                .regex(/^[\\w-]+$/)
                .max(256),
              operation: z.literal('delete'),
            }),
          ]),
        ),
      }),
    )
    .output(z.object({ status: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfigEdgeConfigIdToken: t.procedure
    .input(
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        label: z.string().max(52),
      }),
    )
    .output(z.object({ id: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokenToken: t.procedure
    .input(
      z.object({ edgeConfigId: z.string(), token: z.string(), teamId: z.string().exactOptional() }),
    )
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(
      z.object({
        edgeConfigId: z.string(),
        teamId: z.string().exactOptional(),
        tokens: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
