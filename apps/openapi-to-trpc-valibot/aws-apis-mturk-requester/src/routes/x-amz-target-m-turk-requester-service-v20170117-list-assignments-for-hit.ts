import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssignmentStatusListSchema,
  EntityIdSchema,
  ListAssignmentsForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        HITId: v.intersect([EntityIdSchema, v.pipe(v.any(), v.description('The ID of the HIT.'))]),
        AssignmentStatuses: v.optional(
          v.intersect([
            AssignmentStatusListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The status of the assignments to return: Submitted | Approved | Rejected',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListAssignmentsForHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
