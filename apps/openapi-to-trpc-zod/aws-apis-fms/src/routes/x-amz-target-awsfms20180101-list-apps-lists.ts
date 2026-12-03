import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, ListAppsListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAppsListsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAppsLists: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DefaultLists: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAppsListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
