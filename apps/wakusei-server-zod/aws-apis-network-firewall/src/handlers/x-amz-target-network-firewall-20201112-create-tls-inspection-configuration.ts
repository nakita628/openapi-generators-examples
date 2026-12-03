import { os } from '@orpc/server'
import {
  CreateTLSInspectionConfigurationRequestSchema,
  CreateTLSInspectionConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    description:
      '<p>Creates an Network Firewall TLS inspection configuration. A TLS inspection configuration contains the Certificate Manager certificate references that Network Firewall uses to decrypt and re-encrypt inbound traffic.</p> <p>After you create a TLS inspection configuration, you associate it with a firewall policy.</p> <p>To update the settings for a TLS inspection configuration, use <a>UpdateTLSInspectionConfiguration</a>.</p> <p>To manage a TLS inspection configuration\'s tags, use the standard Amazon Web Services resource tagging operations, <a>ListTagsForResource</a>, <a>TagResource</a>, and <a>UntagResource</a>.</p> <p>To retrieve information about TLS inspection configurations, use <a>ListTLSInspectionConfigurations</a> and <a>DescribeTLSInspectionConfiguration</a>.</p> <p> For more information about TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(CreateTLSInspectionConfigurationRequestSchema)
  .output(CreateTLSInspectionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
