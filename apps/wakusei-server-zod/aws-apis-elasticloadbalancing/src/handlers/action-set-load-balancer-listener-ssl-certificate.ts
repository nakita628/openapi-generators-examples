import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetLoadBalancerListenerSSLCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=SetLoadBalancerListenerSSLCertificate',
    description:
      '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      LoadBalancerPort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      SSLCertificateId: z.string(),
      Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetLoadBalancerListenerSSLCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=SetLoadBalancerListenerSSLCertificate',
    description:
      '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
