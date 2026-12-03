import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeConnectorEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorEntityRouter = t.router({
  postDescribeConnectorEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorEntityName: Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: ' The entity name for that connector. ' }),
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
              description:
                ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
            }),
          ),
          connectorProfileName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w\/!@#+=.-]+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
            }),
          ),
          apiVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: "The version of the API that's used by the connector." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConnectorEntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
