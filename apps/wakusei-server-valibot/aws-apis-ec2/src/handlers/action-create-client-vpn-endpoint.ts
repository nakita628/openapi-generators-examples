import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  ClientVpnAuthenticationRequestSchema,
  SecurityGroupIdSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateClientVpnEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateClientVpnEndpoint',
    description:
      'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientCidrBlock: v.string(),
      ServerCertificateArn: v.string(),
      Authentication: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClientVpnAuthenticationRequestSchema),
      ),
      ConnectionLogOptions: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Indicates whether connection logging is enabled.')),
            ]),
            CloudwatchLogGroup: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
                ),
              ),
            ]),
            CloudwatchLogStream: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the CloudWatch Logs log stream to which the connection data is published.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes the client connection logging options for the Client VPN endpoint.',
        ),
      ),
      DnsServers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      TransportProtocol: v.optional(v.picklist(['tcp', 'udp'])),
      VpnPort: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Description: v.optional(v.string()),
      SplitTunnel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      SecurityGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        ),
      ),
      VpcId: v.optional(v.string()),
      SelfServicePortal: v.optional(v.picklist(['enabled', 'disabled'])),
      ClientConnectOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
                  ),
                ),
              ]),
              LambdaFunctionArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The options for managing connection authorization for new client connections.',
          ),
        ),
      ),
      SessionTimeoutHours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ClientLoginBannerOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
                  ),
                ),
              ]),
              BannerText: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
          ),
        ),
      ),
      Action: v.literal('CreateClientVpnEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateClientVpnEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateClientVpnEndpoint',
    description:
      'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('CreateClientVpnEndpoint'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
