import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateTrafficAllocationDTOSchema,
  TrafficAllocationLatestResponseDTOSchema,
  TrafficAllocationPaginatedResponseSchema,
  TrafficAllocationSchema,
  TrafficTabMetricsDTOSchema,
} from '../components'

const t = initTRPC.create()

export const trafficAllocationsRouter = t.router({
  getTrafficAllocations: t.procedure
    .input(
      v.partial(
        v.object({
          assistantId: v.string(),
          page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          sortOrder: v.picklist(['ASC', 'DESC']),
        }),
      ),
    )
    .output(TrafficAllocationPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrafficAllocations: t.procedure
    .input(CreateTrafficAllocationDTOSchema)
    .output(TrafficAllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficAllocationsLatest: t.procedure
    .input(v.object({ assistantId: v.string() }))
    .output(TrafficAllocationLatestResponseDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficAllocationsMetrics: t.procedure
    .input(
      v.object({
        assistantId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        bucket: v.optional(v.picklist(['hour', 'day'])),
        structuredOutputIds: v.optional(v.pipe(v.array(v.any()), v.maxLength(5))),
      }),
    )
    .output(TrafficTabMetricsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TrafficAllocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
