import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBClusterEndpoint',
    description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterEndpointIdentifier: v.string(),
      Action: v.literal('DeleteDBClusterEndpoint'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBClusterEndpoint',
    description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
