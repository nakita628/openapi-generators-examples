import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBClusterEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBClusterEndpoint',
    description:
      '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterEndpointIdentifier: z.string(),
      Action: z.literal('DeleteDBClusterEndpoint'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBClusterEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBClusterEndpoint',
    description:
      '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
