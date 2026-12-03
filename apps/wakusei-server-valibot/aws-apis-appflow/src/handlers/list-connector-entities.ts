import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListConnectorEntitiesResponseSchema } from '../components'

export const postListConnectorEntities = os
  .route({
    method: 'POST',
    path: '/list-connector-entities',
    description:
      ' Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for <i>Account</i> and <i>Opportunity</i> entities, or query ServiceNow for the <i>Incident</i> entity. ',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        connectorProfileName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
          ),
        ),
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
          v.description(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        ),
        entitiesPath: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\w\/!@#+=,.-]*/), v.maxCodePoints(256)),
          v.description(
            ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
          ),
        ),
        apiVersion: v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(256)),
          v.description("The version of the API that's used by the connector."),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description('The maximum number of items that the operation returns in the response.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048)),
          v.description(
            'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
          ),
        ),
      }),
    ),
  )
  .output(ListConnectorEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
