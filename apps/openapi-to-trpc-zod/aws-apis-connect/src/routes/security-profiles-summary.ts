import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSecurityProfilesResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesSummaryRouter = t.router({
  getSecurityProfilesSummaryInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
