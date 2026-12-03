import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListJobsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListJobs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z.any().meta({ description: "The run's Amazon Resource Name (ARN)." }),
        ),
      }),
    )
    .output(ListJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
