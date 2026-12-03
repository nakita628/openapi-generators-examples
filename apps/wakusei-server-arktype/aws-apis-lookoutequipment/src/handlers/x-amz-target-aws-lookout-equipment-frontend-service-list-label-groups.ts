import { os } from '@orpc/server'
import { type } from 'arktype'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    description: ' Returns a list of the label groups. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'LabelGroupNameBeginsWith?': type(LabelGroupNameSchema).and(
        type('unknown').describe(' The beginning of the name of the label groups to be listed. '),
      ),
    }),
  )
  .output(ListLabelGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
