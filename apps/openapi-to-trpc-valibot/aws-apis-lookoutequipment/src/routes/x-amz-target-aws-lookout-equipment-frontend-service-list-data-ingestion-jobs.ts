import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DatasetNameSchema,
  IngestionJobStatusSchema,
  ListDataIngestionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DatasetName: v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description('The name of the dataset being used for the data ingestion job. '),
            ),
          ]),
          Status: v.intersect([
            IngestionJobStatusSchema,
            v.pipe(v.any(), v.description('Indicates the status of the data ingestion job. ')),
          ]),
        }),
      ),
    )
    .output(ListDataIngestionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
