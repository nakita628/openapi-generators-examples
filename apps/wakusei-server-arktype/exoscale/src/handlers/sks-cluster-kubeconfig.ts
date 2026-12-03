import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSksClusterKubeconfigId = os
  .route({
    method: 'POST',
    path: '/sks-cluster-kubeconfig/{id}',
    tags: ['cluster'],
    summary: 'Generate a new Kubeconfig file for a SKS cluster',
    description: 'This operation returns a Kubeconfig file encoded in base64.',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Validity in seconds of the Kubeconfig user certificate (default: 30 days)'),
      user: type('string').describe(
        'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
      ),
      groups: type('string[]').describe(
        'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
      ),
    }),
  )
  .output(type({ 'kubeconfig?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
