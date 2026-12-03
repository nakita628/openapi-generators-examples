import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DatasetNameSchema,
  ListModelsResponseSchema,
  ModelNameSchema,
  ModelStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListModelsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListModels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            ModelStatusSchema,
            z.any().meta({ description: 'The status of the ML model. ' }),
          )
          .exactOptional(),
        ModelNameBeginsWith: z
          .intersection(
            ModelNameSchema,
            z
              .any()
              .meta({ description: 'The beginning of the name of the ML models being listed. ' }),
          )
          .exactOptional(),
        DatasetNameBeginsWith: z
          .intersection(
            DatasetNameSchema,
            z
              .any()
              .meta({
                description:
                  'The beginning of the name of the dataset of the ML models to be listed. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
