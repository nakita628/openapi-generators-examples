import { os } from '@orpc/server'
import * as v from 'valibot'
import { AthenaIntegrationsSetSchema } from '../components'

export const getActionGetFlowLogsIntegrationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=GetFlowLogsIntegrationTemplate',
    description:
      '<p>Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following:</p> <ul> <li> <p>Create a table in Athena that maps fields to a custom log format</p> </li> <li> <p>Create a Lambda function that updates the table with new partitions on a daily, weekly, or monthly basis</p> </li> <li> <p>Create a table partitioned between two timestamps in the past</p> </li> <li> <p>Create a set of named queries in Athena that you can use to get started quickly</p> </li> </ul>',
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
      FlowLogId: v.string(),
      ConfigDeliveryS3DestinationArn: v.string(),
      IntegrateService: v.pipe(
        v.partial(
          v.object({
            AthenaIntegrations: v.intersect([
              AthenaIntegrationsSetSchema,
              v.pipe(
                v.any(),
                v.description('Information about the integration with Amazon Athena.'),
              ),
            ]),
          }),
        ),
        v.description('Describes service integrations with VPC Flow logs.'),
      ),
      Action: v.literal('GetFlowLogsIntegrationTemplate'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetFlowLogsIntegrationTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=GetFlowLogsIntegrationTemplate',
    description:
      '<p>Generates a CloudFormation template that streamlines and automates the integration of VPC flow logs with Amazon Athena. This make it easier for you to query and gain insights from VPC flow logs data. Based on the information that you provide, we configure resources in the template to do the following:</p> <ul> <li> <p>Create a table in Athena that maps fields to a custom log format</p> </li> <li> <p>Create a Lambda function that updates the table with new partitions on a daily, weekly, or monthly basis</p> </li> <li> <p>Create a table partitioned between two timestamps in the past</p> </li> <li> <p>Create a set of named queries in Athena that you can use to get started quickly</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('GetFlowLogsIntegrationTemplate'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
