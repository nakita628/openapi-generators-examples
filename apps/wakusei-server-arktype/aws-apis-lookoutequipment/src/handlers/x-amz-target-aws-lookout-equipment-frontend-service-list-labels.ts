import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      LabelGroupName: type(LabelGroupNameSchema).and(
        type('unknown').describe(' Retruns the name of the label group. '),
      ),
      'IntervalStartTime?': type(TimestampSchema).and(
        type('unknown').describe(
          ' Returns all the labels with a end time equal to or later than the start time given. ',
        ),
      ),
      'IntervalEndTime?': type(TimestampSchema).and(
        type('unknown').describe(
          ' Returns all labels with a start time earlier than the end time given. ',
        ),
      ),
      'FaultCode?': type(FaultCodeSchema).and(
        type('unknown').describe(' Returns labels with a particular fault code. '),
      ),
      'Equipment?': type(EquipmentSchema).and(
        type('unknown').describe(
          ' Lists the labels that pertain to a particular piece of equipment. ',
        ),
      ),
    }),
  )
  .output(ListLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
