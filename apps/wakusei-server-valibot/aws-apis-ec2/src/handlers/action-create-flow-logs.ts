import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      DeliverLogsPermissionArn: v.optional(v.string()),
      DeliverCrossAccountRole: v.optional(v.string()),
      LogGroupName: v.optional(v.string()),
      ResourceId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([FlowLogResourceIdSchema, v.any()])),
      ),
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
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      MaxAggregationInterval: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateFlowLogs = os
  .route({
    method: 'POST',
    path: '/#Action=CreateFlowLogs',
    description:
      '<p>Creates one or more flow logs to capture information about IP traffic for a specific network interface, subnet, or VPC. </p> <p>Flow log data for a monitored network interface is recorded as flow log records, which are log events consisting of fields that describe the traffic flow. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html#flow-log-records">Flow log records</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>When publishing to CloudWatch Logs, flow log records are published to a log group, and each network interface has a unique log stream in the log group. When publishing to Amazon S3, flow log records for all of the monitored network interfaces are published to a single log file object that is stored in the specified bucket.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html">VPC Flow Logs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateFlowLogs'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
