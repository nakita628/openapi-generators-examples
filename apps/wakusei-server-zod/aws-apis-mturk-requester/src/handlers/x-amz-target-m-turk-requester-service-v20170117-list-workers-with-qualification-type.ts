import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EntityIdSchema,
  ListWorkersWithQualificationTypeResponseSchema,
  QualificationStatusSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    description:
      ' The <code>ListWorkersWithQualificationType</code> operation returns all of the Workers that have been associated with a given Qualification type. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      QualificationTypeId: z.intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Qualification type of the Qualifications to return.',
          }),
      ),
      Status: z
        .intersection(
          QualificationStatusSchema,
          z
            .any()
            .meta({
              description:
                ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListWorkersWithQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
