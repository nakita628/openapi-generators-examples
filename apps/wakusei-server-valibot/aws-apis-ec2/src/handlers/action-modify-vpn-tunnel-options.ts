import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  IKEVersionsRequestListSchema,
  IntegerSchema,
  Phase1DHGroupNumbersRequestListSchema,
  Phase1EncryptionAlgorithmsRequestListSchema,
  Phase1IntegrityAlgorithmsRequestListSchema,
  Phase2DHGroupNumbersRequestListSchema,
  Phase2EncryptionAlgorithmsRequestListSchema,
  Phase2IntegrityAlgorithmsRequestListSchema,
  StringSchema,
  VpnTunnelLogOptionsSpecificationSchema,
} from '../components'

export const getActionModifyVpnTunnelOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnTunnelOptions',
    description:
      'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpnConnectionId: v.string(),
      VpnTunnelOutsideIpAddress: v.string(),
      TunnelOptions: v.pipe(
        v.partial(
          v.object({
            TunnelInsideCidr: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway. </p> <p>Constraints: A size /30 CIDR block from the <code>169.254.0.0/16</code> range. The following CIDR blocks are reserved and cannot be used:</p> <ul> <li> <p> <code>169.254.0.0/30</code> </p> </li> <li> <p> <code>169.254.1.0/30</code> </p> </li> <li> <p> <code>169.254.2.0/30</code> </p> </li> <li> <p> <code>169.254.3.0/30</code> </p> </li> <li> <p> <code>169.254.4.0/30</code> </p> </li> <li> <p> <code>169.254.5.0/30</code> </p> </li> <li> <p> <code>169.254.169.252/30</code> </p> </li> </ul>',
                ),
              ),
            ]),
            TunnelInsideIpv6Cidr: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.</p> <p>Constraints: A size /126 CIDR block from the local <code>fd00::/8</code> range.</p>',
                ),
              ),
            ]),
            PreSharedKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and the customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
                ),
              ),
            ]),
            Phase1LifetimeSeconds: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The lifetime for phase 1 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 28,800.</p> <p>Default: <code>28800</code> </p>',
                ),
              ),
            ]),
            Phase2LifetimeSeconds: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The lifetime for phase 2 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 3,600. The value must be less than the value for <code>Phase1LifetimeSeconds</code>.</p> <p>Default: <code>3600</code> </p>',
                ),
              ),
            ]),
            RekeyMarginTimeSeconds: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for <code>RekeyFuzzPercentage</code>.</p> <p>Constraints: A value between 60 and half of <code>Phase2LifetimeSeconds</code>.</p> <p>Default: <code>540</code> </p>',
                ),
              ),
            ]),
            RekeyFuzzPercentage: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The percentage of the rekey window (determined by <code>RekeyMarginTimeSeconds</code>) during which the rekey time is randomly selected.</p> <p>Constraints: A value between 0 and 100.</p> <p>Default: <code>100</code> </p>',
                ),
              ),
            ]),
            ReplayWindowSize: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of packets in an IKE replay window.</p> <p>Constraints: A value between 64 and 2048.</p> <p>Default: <code>1024</code> </p>',
                ),
              ),
            ]),
            DPDTimeoutSeconds: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of seconds after which a DPD timeout occurs.</p> <p>Constraints: A value greater than or equal to 30.</p> <p>Default: <code>30</code> </p>',
                ),
              ),
            ]),
            DPDTimeoutAction: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The action to take after DPD timeout occurs. Specify <code>restart</code> to restart the IKE initiation. Specify <code>clear</code> to end the IKE session.</p> <p>Valid Values: <code>clear</code> | <code>none</code> | <code>restart</code> </p> <p>Default: <code>clear</code> </p>',
                ),
              ),
            ]),
            Phase1EncryptionAlgorithms: v.intersect([
              Phase1EncryptionAlgorithmsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                ),
              ),
            ]),
            Phase2EncryptionAlgorithms: v.intersect([
              Phase2EncryptionAlgorithmsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                ),
              ),
            ]),
            Phase1IntegrityAlgorithms: v.intersect([
              Phase1IntegrityAlgorithmsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                ),
              ),
            ]),
            Phase2IntegrityAlgorithms: v.intersect([
              Phase2IntegrityAlgorithmsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                ),
              ),
            ]),
            Phase1DHGroupNumbers: v.intersect([
              Phase1DHGroupNumbersRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                ),
              ),
            ]),
            Phase2DHGroupNumbers: v.intersect([
              Phase2DHGroupNumbersRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>5</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                ),
              ),
            ]),
            IKEVersions: v.intersect([
              IKEVersionsRequestListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The IKE versions that are permitted for the VPN tunnel.</p> <p>Valid values: <code>ikev1</code> | <code>ikev2</code> </p>',
                ),
              ),
            ]),
            StartupAction: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify <code>start</code> for Amazon Web Services to initiate the IKE negotiation.</p> <p>Valid Values: <code>add</code> | <code>start</code> </p> <p>Default: <code>add</code> </p>',
                ),
              ),
            ]),
            LogOptions: v.intersect([
              VpnTunnelLogOptionsSpecificationSchema,
              v.pipe(v.any(), v.description('Options for logging VPN tunnel activity.')),
            ]),
            EnableTunnelLifecycleControl: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Turn on or off tunnel endpoint lifecycle control feature.'),
              ),
            ]),
          }),
        ),
        v.description('The Amazon Web Services Site-to-Site VPN tunnel options to modify.'),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      SkipTunnelReplacement: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVpnTunnelOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpnTunnelOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpnTunnelOptions',
    description:
      'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyVpnTunnelOptions'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
