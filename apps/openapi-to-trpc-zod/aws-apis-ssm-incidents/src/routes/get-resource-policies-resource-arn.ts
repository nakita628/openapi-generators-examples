import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourcePoliciesOutputSchema } from '../components'

const t = initTRPC.create()

export const getResourcePoliciesResourceArnRouter = t.router({
  postGetResourcePoliciesResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetResourcePoliciesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
