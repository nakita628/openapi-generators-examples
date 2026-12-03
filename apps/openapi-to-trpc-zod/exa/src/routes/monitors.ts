import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchMonitorsRequestSchema,
  BatchMonitorsResponseSchema,
  CreateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  ListSearchMonitorRunsResponseSchema,
  ListSearchMonitorsResponseSchema,
  SearchMonitorContentsSchema,
  SearchMonitorOutputSchemaSchema,
  SearchMonitorRunSchema,
  SearchMonitorSchema,
  TriggerSearchMonitorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
    .input(
      z.object({
        status: z
          .enum(['active', 'paused', 'disabled'])
          .meta({ description: 'Filter monitors by status' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        name: z
          .string()
          .max(250)
          .meta({ description: 'Filter monitors by name (case-insensitive substring match)' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          })
          .exactOptional(),
      }),
    )
    .output(ListSearchMonitorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitors: t.procedure
    .input(CreateSearchMonitorParametersSchema)
    .output(CreateSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsBatch: t.procedure
    .input(BatchMonitorsRequestSchema)
    .output(BatchMonitorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(SearchMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(SearchMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Update the monitor name' })
          .exactOptional(),
        status: z
          .enum(['active', 'paused'])
          .meta({ description: 'Update the monitor status (can only set to `active` or `paused`)' })
          .exactOptional(),
        search: z
          .object({
            query: z
              .string()
              .min(1)
              .meta({ description: 'The query string for the search.' })
              .exactOptional(),
            numResults: z
              .int()
              .min(1)
              .max(100)
              .default(10)
              .meta({
                description:
                  'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
              })
              .exactOptional(),
            includeDomains: z
              .array(z.string())
              .meta({ description: 'Restrict search results to these domains.' })
              .exactOptional(),
            excludeDomains: z
              .array(z.string())
              .meta({ description: 'Exclude these domains from search results.' })
              .exactOptional(),
            contents: SearchMonitorContentsSchema.exactOptional(),
          })
          .meta({
            description: 'Partial search params to merge. All fields are optional for updates.',
          })
          .exactOptional(),
        trigger: z
          .union([
            z.object({
              type: z
                .literal('interval')
                .default('interval')
                .meta({
                  description: 'The type of trigger. Currently only `interval` is supported.',
                })
                .exactOptional(),
              period: z
                .string()
                .meta({
                  description:
                    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
                })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({ description: 'Update the schedule. Set to null to remove the schedule.' })
          .exactOptional(),
        outputSchema: SearchMonitorOutputSchemaSchema.exactOptional(),
        metadata: z
          .union([
            z
              .record(z.string(), z.string())
              .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
            z.null(),
          ])
          .meta({
            description:
              'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
          })
          .exactOptional(),
        webhook: z
          .object({
            url: z
              .url()
              .meta({
                description:
                  'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
              })
              .exactOptional(),
            events: z
              .array(
                z.enum([
                  'monitor.created',
                  'monitor.updated',
                  'monitor.deleted',
                  'monitor.run.created',
                  'monitor.run.completed',
                ]),
              )
              .meta({
                description:
                  'Which events to subscribe to. Defaults to all events if not specified.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Partial webhook params to merge. All fields are optional for updates.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsIdTrigger: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(TriggerSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRuns: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
      }),
    )
    .output(ListSearchMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRunsRunId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        runId: z.string().meta({ description: 'The run ID' }),
      }),
    )
    .output(SearchMonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
