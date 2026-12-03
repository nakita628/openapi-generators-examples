import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectorProfileNameSchema, DescribeConnectorProfilesResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorProfilesRouter = t.router({
  postDescribeConnectorProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          connectorProfileNames: v.pipe(
            v.pipe(v.array(ConnectorProfileNameSchema), v.minLength(0), v.maxLength(100)),
            v.description(
              ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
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
          connectorLabel: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
            v.description(
              'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeConnectorProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
