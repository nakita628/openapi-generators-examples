import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorRouter = t.router({
  postDescribeConnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorType: Schema.Literals([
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
            description:
              'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
          }),
          connectorLabel: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9][\w!@#.-]+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
