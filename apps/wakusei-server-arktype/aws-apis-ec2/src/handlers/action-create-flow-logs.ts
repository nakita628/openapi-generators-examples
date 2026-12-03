import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      'DeliverLogsPermissionArn?': type('string'),
      'DeliverCrossAccountRole?': type('string'),
      'LogGroupName?': type('string'),
      ResourceId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FlowLogResourceIdSchema).and('unknown')).array(),
      ),
      ResourceType: type(
        "'VPC' | 'Subnet' | 'NetworkInterface' | 'TransitGateway' | 'TransitGatewayAttachment'",
      ),
      'TrafficType?': type("'ACCEPT' | 'REJECT' | 'ALL'"),
      'LogDestinationType?': type("'cloud-watch-logs' | 's3' | 'kinesis-data-firehose'"),
      'LogDestination?': type('string'),
      'LogFormat?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'MaxAggregationInterval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DestinationOptions?': type({
        'FileFormat?': type(DestinationFileFormatSchema).and(
          type('unknown').describe(
            'The format for the flow log. The default is <code>plain-text</code>.',
          ),
        ),
        'HiveCompatiblePartitions?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The default is <code>false</code>.',
          ),
        ),
        'PerHourPartition?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether to partition the flow log per hour. This reduces the cost and response time for queries. The default is <code>false</code>.',
          ),
        ),
      }).describe('Describes the destination options for a flow log.'),
      Action: type("'CreateFlowLogs'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateFlowLogs'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
