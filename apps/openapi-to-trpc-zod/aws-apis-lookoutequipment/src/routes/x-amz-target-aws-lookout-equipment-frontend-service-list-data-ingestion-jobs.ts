import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DatasetNameSchema,
  IngestionJobStatusSchema,
  ListDataIngestionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatasetName: z
          .intersection(
            DatasetNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the dataset being used for the data ingestion job. ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            IngestionJobStatusSchema,
            z.any().meta({ description: 'Indicates the status of the data ingestion job. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataIngestionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
