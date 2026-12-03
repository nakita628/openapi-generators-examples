import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAssociatedGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceResourceArnGroups: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          )
          .min(1)
          .max(2048),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAssociatedGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
