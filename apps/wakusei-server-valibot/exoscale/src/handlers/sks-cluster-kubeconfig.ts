import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description(
            'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
          ),
        ),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
        ),
      ),
      groups: v.pipe(
        v.array(v.string()),
        v.description(
          'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ kubeconfig: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
