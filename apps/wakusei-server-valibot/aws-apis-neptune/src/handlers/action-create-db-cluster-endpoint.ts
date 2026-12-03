import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBClusterIdentifier: v.string(),
      DBClusterEndpointIdentifier: v.string(),
      EndpointType: v.string(),
      StaticMembers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      ExcludedMembers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateDBClusterEndpoint'),
      Version: v.literal('2014-10-31'),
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
    v.object({ Action: v.literal('CreateDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
