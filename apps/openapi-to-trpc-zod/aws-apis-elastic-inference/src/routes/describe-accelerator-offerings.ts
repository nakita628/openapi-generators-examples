import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorOfferingsRouter = t.router({
  postDescribeAcceleratorOfferings: t.procedure
    .input(
      z.object({
        locationType: z
          .enum(['region', 'availability-zone', 'availability-zone-id'])
          .meta({
            description:
              ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
          }),
        acceleratorTypes: z
          .array(AcceleratorTypeNameSchema)
          .min(0)
          .max(100)
          .meta({ description: ' The list of accelerator types to describe. ' })
          .exactOptional(),
      }),
    )
    .output(DescribeAcceleratorOfferingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
