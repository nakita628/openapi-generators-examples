import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          includeChannelId: v.string(),
          includeStatus: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListHarvestJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHarvestJobs: t.procedure
    .input(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.description('The end of the time-window which will be harvested\n'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
          ),
        ),
        originEndpointId: v.pipe(
          v.string(),
          v.description(
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          ),
        ),
        s3Destination: v.pipe(
          v.partial(
            v.object({
              BucketName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of an S3 bucket within which harvested content will be exported\n',
                  ),
                ),
              ]),
              ManifestKey: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                  ),
                ),
              ]),
              RoleArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The IAM role used to write to the specified S3 bucket\n'),
                ),
              ]),
            }),
          ),
          v.description(
            'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description('The start of the time-window which will be harvested\n'),
        ),
      }),
    )
    .output(CreateHarvestJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHarvestJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DescribeHarvestJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
