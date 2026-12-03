import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateHarvestJobResponseSchema,
  DescribeHarvestJobResponseSchema,
  ListHarvestJobsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const harvestJobsRouter = t.router({
  getHarvestJobs: t.procedure
    .input(
      z.object({
        includeChannelId: z.string().exactOptional(),
        includeStatus: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListHarvestJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHarvestJobs: t.procedure
    .input(
      z.object({
        endTime: z
          .string()
          .meta({ description: 'The end of the time-window which will be harvested\n' }),
        id: z
          .string()
          .meta({
            description:
              'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
          }),
        originEndpointId: z
          .string()
          .meta({
            description:
              'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          }),
        s3Destination: z
          .object({
            BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of an S3 bucket within which harvested content will be exported\n',
                  }),
              )
              .exactOptional(),
            ManifestKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          }),
        startTime: z
          .string()
          .meta({ description: 'The start of the time-window which will be harvested\n' }),
      }),
    )
    .output(CreateHarvestJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHarvestJobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DescribeHarvestJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
