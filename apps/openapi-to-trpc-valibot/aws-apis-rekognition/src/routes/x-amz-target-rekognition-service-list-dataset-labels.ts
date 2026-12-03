import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DatasetArnSchema, ListDatasetLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListDatasetLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceListDatasetLabels: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatasetArn: v.intersect([
          DatasetArnSchema,
          v.pipe(
            v.any(),
            v.description(' The Amazon Resource Name (ARN) of the dataset that you want to use. '),
          ),
        ]),
      }),
    )
    .output(ListDatasetLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
