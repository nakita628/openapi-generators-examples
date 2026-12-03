import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      '<p>Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.string(),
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
      '<p>Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
