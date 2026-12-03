import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiLogSchema, ApiLogsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const apiLogsRouter = t.router({
  getApiLogs: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          from_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          to_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-08-09'] }),
          ),
          'http_methods[]': v.pipe(
            v.array(v.picklist(['post', 'put', 'patch', 'delete'])),
            v.metadata({ examples: [['post', 'put']] }),
          ),
          'http_statuses[]': v.pipe(
            v.array(
              v.union([
                v.picklist(['succeeded', 'failed']),
                v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
              ]),
            ),
            v.metadata({ examples: [['failed', 'succeeded', 404]] }),
          ),
          api_version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
          'request_paths[]': v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] }),
          ),
          'clients[]': v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['Lago Ruby v1.26.0']] }),
          ),
        }),
      ),
    )
    .output(ApiLogsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsRequestId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
        ),
      }),
    )
    .output(ApiLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
