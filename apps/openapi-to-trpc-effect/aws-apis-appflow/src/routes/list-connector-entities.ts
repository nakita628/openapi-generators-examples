import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListConnectorEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const listConnectorEntitiesRouter = t.router({
  postListConnectorEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorProfileName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w\/!@#+=.-]+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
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
          entitiesPath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\w\/!@#+=,.-]*/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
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
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({
              description:
                'The maximum number of items that the operation returns in the response.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectorEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
