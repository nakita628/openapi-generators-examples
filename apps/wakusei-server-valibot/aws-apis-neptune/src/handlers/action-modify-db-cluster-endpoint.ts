import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBClusterEndpoint',
    description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterEndpointIdentifier: v.string(),
      EndpointType: v.optional(v.string()),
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
      Action: v.literal('ModifyDBClusterEndpoint'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBClusterEndpoint',
    description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
