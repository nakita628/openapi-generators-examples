import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeConnectorEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorEntityRouter = t.router({
  postDescribeConnectorEntity: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
