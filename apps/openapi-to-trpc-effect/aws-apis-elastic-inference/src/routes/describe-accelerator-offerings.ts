import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorOfferingsRouter = t.router({
  postDescribeAcceleratorOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationType: Schema.Literals([
            'region',
            'availability-zone',
            'availability-zone-id',
          ]).annotate({
            description:
              ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
          }),
          acceleratorTypes: Schema.optionalKey(
            Schema.Array(AcceleratorTypeNameSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({ description: ' The list of accelerator types to describe. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAcceleratorOfferingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
