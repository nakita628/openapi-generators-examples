import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContinuousExportIdsSchema, DescribeContinuousExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        exportIds: z
          .intersection(
            ContinuousExportIdsSchema,
            z.any().meta({ description: 'The unique IDs assigned to the exports.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeContinuousExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
