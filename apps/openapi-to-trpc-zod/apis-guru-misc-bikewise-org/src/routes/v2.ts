import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Incidents: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().exactOptional(),
        occurred_before: z.int32().exactOptional(),
        occurred_after: z.int32().exactOptional(),
        incident_type: z
          .enum(['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'])
          .exactOptional(),
        proximity: z.string().exactOptional(),
        proximity_square: z.int32().default(100).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IncidentsId: t.procedure.input(z.object({ id: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Locations: t.procedure
    .input(
      z.object({
        occurred_before: z.int32().exactOptional(),
        occurred_after: z.int32().exactOptional(),
        incident_type: z
          .enum(['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'])
          .exactOptional(),
        proximity: z.string().exactOptional(),
        proximity_square: z.int32().default(100).exactOptional(),
        query: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        all: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsMarkers: t.procedure
    .input(
      z.object({
        occurred_before: z.int32().exactOptional(),
        occurred_after: z.int32().exactOptional(),
        incident_type: z
          .enum(['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'])
          .exactOptional(),
        proximity: z.string().exactOptional(),
        proximity_square: z.int32().default(100).exactOptional(),
        query: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        all: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
