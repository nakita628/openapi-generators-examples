import { os } from '@orpc/server'
import * as v from 'valibot'
import { VpcEndpointIdSchema } from '../components'

export const getActionAcceptVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptVpcEndpointConnections',
    description: 'Accepts connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ServiceId: v.string(),
      VpcEndpointId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([VpcEndpointIdSchema, v.any()])),
      ),
      Action: v.literal('AcceptVpcEndpointConnections'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptVpcEndpointConnections',
    description: 'Accepts connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AcceptVpcEndpointConnections'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
