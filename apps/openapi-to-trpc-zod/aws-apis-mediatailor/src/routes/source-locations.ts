import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSourceLocationsResponseSchema } from '../components'

const t = initTRPC.create()

export const sourceLocationsRouter = t.router({
  getSourceLocations: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSourceLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
