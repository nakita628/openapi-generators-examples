import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      connectorType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
        ),
      ),
      connectorLabel: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
        ),
      ),
    }),
  )
  .output(DescribeConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
