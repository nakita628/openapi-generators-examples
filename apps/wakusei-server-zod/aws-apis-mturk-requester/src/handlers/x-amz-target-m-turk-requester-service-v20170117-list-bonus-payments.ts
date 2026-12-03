import { os } from '@orpc/server'
import * as z from 'zod'
import { EntityIdSchema, ListBonusPaymentsResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    description:
      ' The <code>ListBonusPayments</code> operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
