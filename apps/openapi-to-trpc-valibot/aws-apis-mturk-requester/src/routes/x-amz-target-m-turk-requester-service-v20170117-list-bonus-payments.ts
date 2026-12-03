import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityIdSchema, ListBonusPaymentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          HITId: v.intersect([
            EntityIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              ),
            ),
          ]),
          AssignmentId: v.intersect([
            EntityIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListBonusPaymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
