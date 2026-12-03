import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  SecurityGroupIdSchema,
  StringSchema,
  ValueStringListSchema,
} from '../components'

export const getActionModifyClientVpnEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClientVpnEndpoint',
    description:
      'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'ServerCertificateArn?': type('string'),
      'ConnectionLogOptions?': type({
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
      'DnsServers?': type({
        'CustomDnsServers?': type(ValueStringListSchema).and(
          type('unknown').describe(
            'The IPv4 address range, in CIDR notation, of the DNS servers to be used. You can specify up to two DNS servers. Ensure that the DNS servers can be reached by the clients. The specified values overwrite the existing values.',
          ),
        ),
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether DNS servers should be used. Specify <code>False</code> to delete the existing DNS servers.',
          ),
        ),
      }).describe('Information about the DNS server to be used.'),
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
      Action: type("'ModifyClientVpnEndpoint'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClientVpnEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClientVpnEndpoint',
    description:
      'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyClientVpnEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
