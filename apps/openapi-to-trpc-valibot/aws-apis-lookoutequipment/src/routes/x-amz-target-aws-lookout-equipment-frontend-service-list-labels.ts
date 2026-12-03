import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EquipmentSchema,
  FaultCodeSchema,
  LabelGroupNameSchema,
  ListLabelsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabels: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        LabelGroupName: v.intersect([
          LabelGroupNameSchema,
          v.pipe(v.any(), v.description(' Retruns the name of the label group. ')),
        ]),
        IntervalStartTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Returns all the labels with a end time equal to or later than the start time given. ',
              ),
            ),
          ]),
        ),
        IntervalEndTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' Returns all labels with a start time earlier than the end time given. ',
              ),
            ),
          ]),
        ),
        FaultCode: v.optional(
          v.intersect([
            FaultCodeSchema,
            v.pipe(v.any(), v.description(' Returns labels with a particular fault code. ')),
          ]),
        ),
        Equipment: v.optional(
          v.intersect([
            EquipmentSchema,
            v.pipe(
              v.any(),
              v.description(' Lists the labels that pertain to a particular piece of equipment. '),
            ),
          ]),
        ),
      }),
    )
    .output(ListLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
