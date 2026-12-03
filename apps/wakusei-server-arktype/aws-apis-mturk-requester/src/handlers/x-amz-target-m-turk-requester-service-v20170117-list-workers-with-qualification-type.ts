import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      QualificationTypeId: type(EntityIdSchema).and(
        type('unknown').describe(
          'The ID of the Qualification type of the Qualifications to return.',
        ),
      ),
      'Status?': type(QualificationStatusSchema).and(
        type('unknown').describe(
          ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
        ),
      ),
    }),
  )
  .output(ListWorkersWithQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
