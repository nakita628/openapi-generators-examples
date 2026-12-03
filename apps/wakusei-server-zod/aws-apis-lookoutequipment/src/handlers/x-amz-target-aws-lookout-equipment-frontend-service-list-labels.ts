import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EquipmentSchema,
  FaultCodeSchema,
  LabelGroupNameSchema,
  ListLabelsResponseSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
    description: ' Provides a list of labels. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      LabelGroupName: z.intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' Retruns the name of the label group. ' }),
      ),
      IntervalStartTime: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                ' Returns all the labels with a end time equal to or later than the start time given. ',
            }),
        )
        .exactOptional(),
      IntervalEndTime: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                ' Returns all labels with a start time earlier than the end time given. ',
            }),
        )
        .exactOptional(),
      FaultCode: z
        .intersection(
          FaultCodeSchema,
          z.any().meta({ description: ' Returns labels with a particular fault code. ' }),
        )
        .exactOptional(),
      Equipment: z
        .intersection(
          EquipmentSchema,
          z
            .any()
            .meta({
              description: ' Lists the labels that pertain to a particular piece of equipment. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
