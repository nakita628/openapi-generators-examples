import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  ClientVpnAuthenticationRequestSchema,
  SecurityGroupIdSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateClientVpnEndpointRouter = t.router({
  getActionCreateClientVpnEndpoint: t.procedure
    .input(
      v.object({
        ClientCidrBlock: v.string(),
        ServerCertificateArn: v.string(),
        Authentication: v.array(ClientVpnAuthenticationRequestSchema),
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
        DnsServers: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        TransportProtocol: v.optional(v.picklist(['tcp', 'udp'])),
        VpnPort: v.optional(v.pipe(v.number(), v.integer())),
        Description: v.optional(v.string()),
        SplitTunnel: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        SecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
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
        SessionTimeoutHours: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('CreateClientVpnEndpoint'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
