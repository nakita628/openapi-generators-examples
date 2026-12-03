import { os } from '@orpc/server'
import * as v from 'valibot'
import { EntityIdSchema, ListHITsForQualificationTypeResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    description:
      ' The <code>ListHITsForQualificationType</code> operation returns the HITs that use the given Qualification type for a Qualification requirement. The operation returns HITs of any status, except for HITs that have been deleted with the <code>DeleteHIT</code> operation or that have been auto-deleted. ',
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
          v.description(' The ID of the Qualification type to use when querying HITs. '),
        ),
      ]),
    }),
  )
  .output(ListHITsForQualificationTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
