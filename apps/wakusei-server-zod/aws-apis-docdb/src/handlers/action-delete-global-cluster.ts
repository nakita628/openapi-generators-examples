import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      Action: z.literal('DeleteGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteGlobalCluster',
    description:
      '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
