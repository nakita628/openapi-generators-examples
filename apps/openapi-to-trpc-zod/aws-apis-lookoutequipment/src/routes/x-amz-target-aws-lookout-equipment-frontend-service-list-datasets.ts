import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DatasetNameSchema, ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatasetNameBeginsWith: z
          .intersection(
            DatasetNameSchema,
            z
              .any()
              .meta({ description: 'The beginning of the name of the datasets to be listed. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
