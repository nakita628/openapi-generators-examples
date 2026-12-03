import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectorProfileNameSchema, DescribeConnectorProfilesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorProfilesRouter = t.router({
  postDescribeConnectorProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          connectorProfileNames: Schema.optionalKey(
            Schema.Array(ConnectorProfileNameSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({
                description:
                  ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
              }),
          ),
          connectorType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: ' The type of connector, such as Salesforce, Amplitude, and so on. ',
            }),
          ),
          connectorLabel: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9][\w!@#.-]+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConnectorProfilesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
