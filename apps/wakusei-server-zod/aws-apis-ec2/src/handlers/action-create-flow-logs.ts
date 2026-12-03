import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DestinationFileFormatSchema,
  FlowLogResourceIdSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateFlowLogs = os
  .route({
    method: 'GET',
    path: '/#Action=CreateFlowLogs',
    description:
      '<p>Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. </p> <p>Flow log data for a monitored network interface is recorded as flow log records, which are log events consisting of fields that describe the traffic flow. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html#flow-log-records">Flow log records</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>When publishing to CloudWatch Logs, flow log records are published to a log group, and each network interface has a unique log stream in the log group. When publishing to Amazon S3, flow log records for all of the monitored network interfaces are published to a single log file object that is stored in the specified bucket.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html">VPC Flow Logs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DeliverLogsPermissionArn: z.string().exactOptional(),
      DeliverCrossAccountRole: z.string().exactOptional(),
      LogGroupName: z.string().exactOptional(),
      ResourceId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(FlowLogResourceIdSchema, z.any())),
      ),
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
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      MaxAggregationInterval: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateFlowLogs = os
  .route({
    method: 'POST',
    path: '/#Action=CreateFlowLogs',
    description:
      '<p>Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. </p> <p>Flow log data for a monitored network interface is recorded as flow log records, which are log events consisting of fields that describe the traffic flow. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html#flow-log-records">Flow log records</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>When publishing to CloudWatch Logs, flow log records are published to a log group, and each network interface has a unique log stream in the log group. When publishing to Amazon S3, flow log records for all of the monitored network interfaces are published to a single log file object that is stored in the specified bucket.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html">VPC Flow Logs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateFlowLogs'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
