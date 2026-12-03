import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  StringSchema,
  TagSpecificationSchema,
  TransitGatewayAttachmentIdSchema,
  TunnelInsideIpVersionSchema,
  VpnTunnelOptionsSpecificationsListSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateVpnConnectionRouter = t.router({
  getActionCreateVpnConnection: t.procedure
    .input(
      v.object({
        CustomerGatewayId: v.string(),
        Type: v.string(),
        VpnGatewayId: v.optional(v.string()),
        TransitGatewayId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableAcceleration: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
                    ),
                  ),
                ]),
                StaticRoutesOnly: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
                    ),
                  ),
                ]),
                TunnelInsideIpVersion: v.intersect([
                  TunnelInsideIpVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
                    ),
                  ),
                ]),
                TunnelOptions: v.intersect([
                  VpnTunnelOptionsSpecificationsListSchema,
                  v.pipe(v.any(), v.description('The tunnel options for the VPN connection.')),
                ]),
                LocalIpv4NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    ),
                  ),
                ]),
                RemoteIpv4NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    ),
                  ),
                ]),
                LocalIpv6NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    ),
                  ),
                ]),
                RemoteIpv6NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    ),
                  ),
                ]),
                OutsideIpAddressType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
                    ),
                  ),
                ]),
                TransportTransitGatewayAttachmentId: v.intersect([
                  TransitGatewayAttachmentIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes VPN connection options.'),
          ),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateVpnConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnection: t.procedure
    .input(v.object({ Action: v.literal('CreateVpnConnection'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
