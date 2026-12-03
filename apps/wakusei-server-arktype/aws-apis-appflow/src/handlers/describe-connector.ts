import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeConnectorResponseSchema } from '../components'

export const postDescribeConnector = os
  .route({
    method: 'POST',
    path: '/describe-connector',
    description:
      'Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors.',
    successDescription: 'Success',
  })
  .input(
    type({
      connectorType: type
        .enumerated(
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
        )
        .describe(
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        ),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
    }),
  )
  .output(DescribeConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
