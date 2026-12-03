import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFleetMetadataRouter = t.router({
  postDescribeFleetMetadata: t.procedure
    .input(
      z.object({
        FleetArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      }),
    )
    .output(DescribeFleetMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
