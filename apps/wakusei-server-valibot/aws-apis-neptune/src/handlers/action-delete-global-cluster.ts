import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      Action: v.literal('DeleteGlobalCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteGlobalCluster',
    description:
      'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
