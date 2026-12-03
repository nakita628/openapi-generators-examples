import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssignmentStatusListSchema,
  EntityIdSchema,
  ListAssignmentsForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        HITId: z.intersection(EntityIdSchema, z.any().meta({ description: 'The ID of the HIT.' })),
        AssignmentStatuses: z
          .intersection(
            AssignmentStatusListSchema,
            z
              .any()
              .meta({
                description:
                  'The status of the assignments to return: Submitted | Approved | Rejected',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssignmentsForHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
