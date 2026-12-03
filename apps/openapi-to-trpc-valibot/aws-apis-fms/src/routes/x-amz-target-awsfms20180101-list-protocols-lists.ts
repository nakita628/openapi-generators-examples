import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, ListProtocolsListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListProtocolsListsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListProtocolsLists: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DefaultLists: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListProtocolsListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
