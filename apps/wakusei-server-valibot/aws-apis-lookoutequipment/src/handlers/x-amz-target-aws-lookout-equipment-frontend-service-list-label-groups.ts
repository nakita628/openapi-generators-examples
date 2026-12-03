import { os } from '@orpc/server'
import * as v from 'valibot'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    description: ' Returns a list of the label groups. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      LabelGroupNameBeginsWith: v.optional(
        v.intersect([
          LabelGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(' The beginning of the name of the label groups to be listed. '),
          ),
        ]),
      ),
    }),
  )
  .output(ListLabelGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
