import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const describeDeviceRouter = t.router({
  postDescribeDevice: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        DeviceId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: "A unique identifier for a registered user's device." }),
      }),
    )
    .output(DescribeDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
