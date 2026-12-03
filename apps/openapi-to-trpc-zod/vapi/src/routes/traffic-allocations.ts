import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        assistantId: z.string().exactOptional(),
        page: z.int().min(1).exactOptional(),
        limit: z.int().min(0).max(1000).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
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
    .input(z.object({ assistantId: z.string() }))
    .output(TrafficAllocationLatestResponseDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficAllocationsMetrics: t.procedure
    .input(
      z.object({
        assistantId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        bucket: z.enum(['hour', 'day']).exactOptional(),
        structuredOutputIds: z.array(z.any()).max(5).exactOptional(),
      }),
    )
    .output(TrafficTabMetricsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficAllocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TrafficAllocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
