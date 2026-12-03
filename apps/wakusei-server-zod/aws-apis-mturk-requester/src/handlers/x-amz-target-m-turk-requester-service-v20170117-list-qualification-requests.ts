import { os } from '@orpc/server'
import * as z from 'zod'
import { EntityIdSchema, ListQualificationRequestsResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    description:
      ' The <code>ListQualificationRequests</code> operation retrieves requests for Qualifications of a particular Qualification type. The owner of the Qualification type calls this operation to poll for pending requests, and accepts them using the AcceptQualification operation. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      QualificationTypeId: z
        .intersection(
          EntityIdSchema,
          z.any().meta({ description: 'The ID of the QualificationType.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListQualificationRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
