import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasets: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
