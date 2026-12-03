import { os } from '@orpc/server'
import * as z from 'zod'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    description: ' Returns a list of the label groups. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      LabelGroupNameBeginsWith: z
        .intersection(
          LabelGroupNameSchema,
          z
            .any()
            .meta({ description: ' The beginning of the name of the label groups to be listed. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLabelGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
