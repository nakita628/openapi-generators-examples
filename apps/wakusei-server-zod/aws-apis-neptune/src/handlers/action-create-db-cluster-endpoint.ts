import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBClusterEndpoint',
    description:
      'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      DBClusterEndpointIdentifier: z.string(),
      EndpointType: z.string(),
      StaticMembers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      ExcludedMembers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateDBClusterEndpoint'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBClusterEndpoint',
    description:
      'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
