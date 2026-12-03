import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeListenerCertificates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeListenerCertificates',
    description:
      '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ListenerArn: z.string(),
      Marker: z.string().exactOptional(),
      PageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .exactOptional(),
      Action: z.literal('DescribeListenerCertificates'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeListenerCertificates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeListenerCertificates',
    description:
      '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeListenerCertificates'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
