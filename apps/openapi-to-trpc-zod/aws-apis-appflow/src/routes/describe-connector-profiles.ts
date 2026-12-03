import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectorProfileNameSchema, DescribeConnectorProfilesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorProfilesRouter = t.router({
  postDescribeConnectorProfiles: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        connectorProfileNames: z
          .array(ConnectorProfileNameSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          })
          .exactOptional(),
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
            description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
          })
          .exactOptional(),
        connectorLabel: z
          .string()
          .regex(/[a-zA-Z0-9][\w!@#.-]+/)
          .max(256)
          .meta({
            description:
              'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeConnectorProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
