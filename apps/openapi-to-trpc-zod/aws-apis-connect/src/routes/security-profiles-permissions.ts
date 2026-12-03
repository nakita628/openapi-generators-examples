import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesPermissionsRouter = t.router({
  getSecurityProfilesPermissionsInstanceIdSecurityProfileId: t.procedure
    .input(
      z.object({
        SecurityProfileId: z.string(),
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityProfilePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
