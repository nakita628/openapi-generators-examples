import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        CustomerGatewayId: z.string(),
        Type: z.string(),
        VpnGatewayId: z.string().exactOptional(),
        TransitGatewayId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Options: z
          .object({
            EnableAcceleration: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
                  }),
              )
              .exactOptional(),
            StaticRoutesOnly: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
                  }),
              )
              .exactOptional(),
            TunnelInsideIpVersion: z
              .intersection(
                TunnelInsideIpVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
                  }),
              )
              .exactOptional(),
            TunnelOptions: z
              .intersection(
                VpnTunnelOptionsSpecificationsListSchema,
                z.any().meta({ description: 'The tunnel options for the VPN connection.' }),
              )
              .exactOptional(),
            LocalIpv4NetworkCidr: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                  }),
              )
              .exactOptional(),
            RemoteIpv4NetworkCidr: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                  }),
              )
              .exactOptional(),
            LocalIpv6NetworkCidr: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                  }),
              )
              .exactOptional(),
            RemoteIpv6NetworkCidr: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                  }),
              )
              .exactOptional(),
            OutsideIpAddressType: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
                  }),
              )
              .exactOptional(),
            TransportTransitGatewayAttachmentId: z
              .intersection(
                TransitGatewayAttachmentIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes VPN connection options.' })
          .exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateVpnConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnection: t.procedure
    .input(z.object({ Action: z.literal('CreateVpnConnection'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
