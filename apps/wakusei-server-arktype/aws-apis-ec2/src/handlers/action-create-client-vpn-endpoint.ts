import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ClientCidrBlock: type('string'),
      ServerCertificateArn: type('string'),
      Authentication: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ClientVpnAuthenticationRequestSchema).array(),
      ),
      ConnectionLogOptions: type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Indicates whether connection logging is enabled.'),
        ),
        'CloudwatchLogGroup?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
          ),
        ),
        'CloudwatchLogStream?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the CloudWatch Logs log stream to which the connection data is published.',
          ),
        ),
      }).describe('Describes the client connection logging options for the Client VPN endpoint.'),
      'DnsServers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'TransportProtocol?': type("'tcp' | 'udp'"),
      'VpnPort?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Description?': type('string'),
      'SplitTunnel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'SecurityGroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      'VpcId?': type('string'),
      'SelfServicePortal?': type("'enabled' | 'disabled'"),
      'ClientConnectOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
          ),
        ),
        'LambdaFunctionArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
          ),
        ),
      }).describe('The options for managing connection authorization for new client connections.'),
      'SessionTimeoutHours?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ClientLoginBannerOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
          ),
        ),
        'BannerText?': type(StringSchema).and(
          type('unknown').describe(
            'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
          ),
        ),
      }).describe(
        'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
      ),
      Action: type("'CreateClientVpnEndpoint'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateClientVpnEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
