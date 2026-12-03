import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceleratorIdSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorsRouter = t.router({
  postDescribeAccelerators: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        acceleratorIds: z
          .array(AcceleratorIdSchema)
          .min(0)
          .max(1000)
          .meta({ description: ' The IDs of the accelerators to describe. ' })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
