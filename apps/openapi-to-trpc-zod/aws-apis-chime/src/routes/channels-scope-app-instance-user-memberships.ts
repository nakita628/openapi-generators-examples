import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListChannelMembershipsForAppInstanceUserResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsScopeAppInstanceUserMembershipsRouter = t.router({
  getChannelsScopeAppInstanceUserMemberships: t.procedure
    .input(
      z.object({
        'app-instance-user-arn': z
          .string()
          .regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .min(5)
          .max(1600)
          .exactOptional(),
        'max-results': z.int().min(1).max(50).exactOptional(),
        'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        scope: z.literal('app-instance-user-memberships'),
      }),
    )
    .output(ListChannelMembershipsForAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
