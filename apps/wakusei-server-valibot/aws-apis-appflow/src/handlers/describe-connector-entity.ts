import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      connectorEntityName: v.pipe(
        v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(1024)),
        v.description(' The entity name for that connector. '),
      ),
      connectorType: v.optional(
        v.pipe(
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
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
          ),
        ),
      ),
      connectorProfileName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        ),
      ),
      apiVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256)),
          v.description("The version of the API that's used by the connector."),
        ),
      ),
    }),
  )
  .output(DescribeConnectorEntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
