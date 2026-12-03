import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        DeliverLogsPermissionArn: v.optional(v.string()),
        DeliverCrossAccountRole: v.optional(v.string()),
        LogGroupName: v.optional(v.string()),
        ResourceId: v.array(v.intersect([FlowLogResourceIdSchema, v.any()])),
        ResourceType: v.picklist([
          'VPC',
          'Subnet',
          'NetworkInterface',
          'TransitGateway',
          'TransitGatewayAttachment',
        ]),
        TrafficType: v.optional(v.picklist(['ACCEPT', 'REJECT', 'ALL'])),
        LogDestinationType: v.optional(
          v.picklist(['cloud-watch-logs', 's3', 'kinesis-data-firehose']),
        ),
        LogDestination: v.optional(v.string()),
        LogFormat: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        MaxAggregationInterval: v.optional(v.pipe(v.number(), v.integer())),
        DestinationOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FileFormat: v.intersect([
                  DestinationFileFormatSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The format for the flow log. The default is <code>plain-text</code>.',
                    ),
                  ),
                ]),
                HiveCompatiblePartitions: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
                    ),
                  ),
                ]),
                PerHourPartition: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the destination options for a flow log.'),
          ),
        ),
        Action: v.literal('CreateFlowLogs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFlowLogs: t.procedure
    .input(v.object({ Action: v.literal('CreateFlowLogs'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
