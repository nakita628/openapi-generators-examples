import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectorProfileNameSchema, DescribeConnectorProfilesResponseSchema } from '../components'

export const postDescribeConnectorProfiles = os
  .route({
    method: 'POST',
    path: '/describe-connector-profiles',
    description:
      '<p> Returns a list of <code>connector-profile</code> details matching the provided <code>connector-profile</code> names and <code>connector-types</code>. Both input lists are optional, and you can use them to filter the result. </p> <p>If no names or <code>connector-types</code> are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'connectorProfileNames?': type(type(ConnectorProfileNameSchema).array())
        .and(type('0 <= unknown[] <= 100'))
        .describe(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      'connectorType?': type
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
        .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
        ),
    }),
  )
  .output(DescribeConnectorProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
