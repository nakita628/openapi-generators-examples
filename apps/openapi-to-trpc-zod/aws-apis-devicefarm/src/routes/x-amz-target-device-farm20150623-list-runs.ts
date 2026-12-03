import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AmazonResourceNameSchema, ListRunsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListRunsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListRuns: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        arn: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
            }),
        ),
      }),
    )
    .output(ListRunsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
