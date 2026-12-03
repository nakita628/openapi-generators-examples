import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, ListProtocolsListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListProtocolsListsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListProtocolsLists: t.procedure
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
    .output(ListProtocolsListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
