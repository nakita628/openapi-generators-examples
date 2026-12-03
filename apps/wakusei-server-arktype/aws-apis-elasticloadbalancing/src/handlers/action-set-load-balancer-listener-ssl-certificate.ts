import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetLoadBalancerListenerSSLCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=SetLoadBalancerListenerSSLCertificate',
    description:
      '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      LoadBalancerPort: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      SSLCertificateId: type('string'),
      Action: type("'SetLoadBalancerListenerSSLCertificate'"),
      Version: type("'2012-06-01'"),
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
    type({
      Action: type("'SetLoadBalancerListenerSSLCertificate'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
