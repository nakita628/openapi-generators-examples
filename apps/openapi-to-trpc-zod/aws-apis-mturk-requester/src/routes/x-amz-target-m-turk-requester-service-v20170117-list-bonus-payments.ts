import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityIdSchema, ListBonusPaymentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              }),
          )
          .exactOptional(),
        AssignmentId: z
          .intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBonusPaymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
