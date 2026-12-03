import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DestinationFileFormatSchema,
  FlowLogResourceIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateFlowLogsRouter = t.router({
  getActionCreateFlowLogs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DeliverLogsPermissionArn: z.string().exactOptional(),
        DeliverCrossAccountRole: z.string().exactOptional(),
        LogGroupName: z.string().exactOptional(),
        ResourceId: z.array(z.intersection(FlowLogResourceIdSchema, z.any())),
        ResourceType: z.enum([
          'VPC',
          'Subnet',
          'NetworkInterface',
          'TransitGateway',
          'TransitGatewayAttachment',
        ]),
        TrafficType: z.enum(['ACCEPT', 'REJECT', 'ALL']).exactOptional(),
        LogDestinationType: z
          .enum(['cloud-watch-logs', 's3', 'kinesis-data-firehose'])
          .exactOptional(),
        LogDestination: z.string().exactOptional(),
        LogFormat: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        MaxAggregationInterval: z.int().exactOptional(),
        DestinationOptions: z
          .object({
            FileFormat: z
              .intersection(
                DestinationFileFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The format for the flow log. The default is <code>plain-text</code>.',
                  }),
              )
              .exactOptional(),
            HiveCompatiblePartitions: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
                  }),
              )
              .exactOptional(),
            PerHourPartition: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the destination options for a flow log.' })
          .exactOptional(),
        Action: z.literal('CreateFlowLogs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFlowLogs: t.procedure
    .input(z.object({ Action: z.literal('CreateFlowLogs'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
