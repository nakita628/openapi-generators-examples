import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      QualificationTypeId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Qualification type of the Qualifications to return.'),
        ),
      ]),
      Status: v.optional(
        v.intersect([
          QualificationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListWorkersWithQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
