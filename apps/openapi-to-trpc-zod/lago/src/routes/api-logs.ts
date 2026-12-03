import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiLogSchema, ApiLogsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const apiLogsRouter = t.router({
  getApiLogs: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        'http_methods[]': z
          .array(z.enum(['post', 'put', 'patch', 'delete']))
          .meta({ examples: [['post', 'put']] })
          .exactOptional(),
        'http_statuses[]': z
          .array(z.union([z.enum(['succeeded', 'failed']), z.int().min(100).max(599)]))
          .meta({ examples: [['failed', 'succeeded', 404]] })
          .exactOptional(),
        api_version: z
          .string()
          .meta({ examples: ['v1'] })
          .exactOptional(),
        'request_paths[]': z
          .array(z.string())
          .meta({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] })
          .exactOptional(),
        'clients[]': z
          .array(z.string())
          .meta({ examples: [['Lago Ruby v1.26.0']] })
          .exactOptional(),
      }),
    )
    .output(ApiLogsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsRequestId: t.procedure
    .input(
      z.object({
        request_id: z.string().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    )
    .output(ApiLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
