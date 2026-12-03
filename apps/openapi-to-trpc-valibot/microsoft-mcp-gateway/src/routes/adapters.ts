import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AdapterSchema } from '../components'

const t = initTRPC.create()

export const adaptersRouter = t.router({
  getAdapters: t.procedure.output(v.array(AdapterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdapters: t.procedure
    .input(
      v.object({
        name: v.string(),
        imageName: v.string(),
        imageVersion: v.string(),
        description: v.optional(v.string()),
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(AdapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdaptersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        id: v.optional(v.string()),
        imageName: v.optional(v.string()),
        imageVersion: v.optional(v.string()),
        environmentVariables: v.optional(v.object({})),
        replicaCount: v.optional(v.pipe(v.number(), v.integer())),
        protocol: v.optional(v.string()),
        connectionType: v.optional(v.string()),
        description: v.optional(v.string()),
        createdBy: v.optional(v.string()),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        lastUpdatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdaptersName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdaptersNameStatus: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.partial(
        v.object({
          readyReplicas: v.pipe(v.number(), v.integer()),
          updatedReplicas: v.pipe(v.number(), v.integer()),
          availableReplicas: v.pipe(v.number(), v.integer()),
          image: v.string(),
          replicaStatus: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersNameLogs: t.procedure.input(v.object({ name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdaptersNameMcp: t.procedure
    .input(
      v.object({
        name: v.string(),
        jsonrpc: v.literal('2.0'),
        id: v.union([v.pipe(v.number(), v.integer()), v.string()]),
        method: v.pipe(v.string(), v.metadata({ examples: ['server/discover'] })),
        params: v.looseObject({
          _meta: v.object({
            'io.modelcontextprotocol/protocolVersion': v.literal('2026-07-28'),
            'io.modelcontextprotocol/clientCapabilities': v.object({}),
            'io.modelcontextprotocol/clientInfo': v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'Optional self-reported implementation metadata, not authenticated identity.',
                ),
              ),
            ),
          }),
        }),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
