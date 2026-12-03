import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorOfferingsRouter = t.router({
  postDescribeAcceleratorOfferings: t.procedure
    .input(
      v.object({
        locationType: v.pipe(
          v.picklist(['region', 'availability-zone', 'availability-zone-id']),
          v.description(
            ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
          ),
        ),
        acceleratorTypes: v.optional(
          v.pipe(
            v.pipe(v.array(AcceleratorTypeNameSchema), v.minLength(0), v.maxLength(100)),
            v.description(' The list of accelerator types to describe. '),
          ),
        ),
      }),
    )
    .output(DescribeAcceleratorOfferingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
