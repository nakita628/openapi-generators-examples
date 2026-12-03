import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DatasetArnSchema, ListDatasetLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListDatasetLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceListDatasetLabels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatasetArn: z.intersection(
          DatasetArnSchema,
          z
            .any()
            .meta({
              description: ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
            }),
        ),
      }),
    )
    .output(ListDatasetLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
