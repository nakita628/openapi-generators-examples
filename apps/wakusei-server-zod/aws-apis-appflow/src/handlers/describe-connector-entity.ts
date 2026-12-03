import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeConnectorEntityResponseSchema } from '../components'

export const postDescribeConnectorEntity = os
  .route({
    method: 'POST',
    path: '/describe-connector-entity',
    description:
      ' Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      connectorEntityName: z
        .string()
        .regex(/\S+/)
        .max(1024)
        .meta({ description: ' The entity name for that connector. ' }),
      connectorType: z
        .enum([
          'Salesforce',
          'Singular',
          'Slack',
          'Redshift',
          'S3',
          'Marketo',
          'Googleanalytics',
          'Zendesk',
          'Servicenow',
          'Datadog',
          'Trendmicro',
          'Snowflake',
          'Dynatrace',
          'Infornexus',
          'Amplitude',
          'Veeva',
          'EventBridge',
          'LookoutMetrics',
          'Upsolver',
          'Honeycode',
          'CustomerProfiles',
          'SAPOData',
          'CustomConnector',
          'Pardot',
        ])
        .meta({
          description:
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
        })
        .exactOptional(),
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        })
        .exactOptional(),
      apiVersion: z
        .string()
        .regex(/\S+/)
        .max(256)
        .meta({ description: "The version of the API that's used by the connector." })
        .exactOptional(),
    }),
  )
  .output(DescribeConnectorEntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
