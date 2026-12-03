import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectorProfileCredentialsSchema,
  ConnectorProfilePropertiesSchema,
  CreateConnectorProfileResponseSchema,
} from '../components'

export const postCreateConnectorProfile = os
  .route({
    method: 'POST',
    path: '/create-connector-profile',
    description:
      ' Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
        ),
      ),
      kmsArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kms:.*:[0-9]+:.*/),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description(
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
          ),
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
      connectorLabel: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
        ),
      ),
      connectionMode: v.pipe(
        v.picklist(['Public', 'Private']),
        v.description(
          ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
        ),
      ),
      connectorProfileConfig: v.pipe(
        v.partial(
          v.object({
            connectorProfileProperties: v.intersect([
              ConnectorProfilePropertiesSchema,
              v.pipe(
                v.any(),
                v.description(' The connector-specific properties of the profile configuration. '),
              ),
            ]),
            connectorProfileCredentials: v.intersect([
              ConnectorProfileCredentialsSchema,
              v.pipe(
                v.any(),
                v.description(' The connector-specific credentials required by each connector. '),
              ),
            ]),
          }),
        ),
        v.description(
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
          ),
        ),
      ),
    }),
  )
  .output(CreateConnectorProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
