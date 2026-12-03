import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSecurityProfilesForTargetResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesForTargetSecurityProfileTargetArnRouter = t.router({
  getSecurityProfilesForTargetSecurityProfileTargetArn: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        recursive: z.boolean().exactOptional(),
        securityProfileTargetArn: z.string(),
      }),
    )
    .output(ListSecurityProfilesForTargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
