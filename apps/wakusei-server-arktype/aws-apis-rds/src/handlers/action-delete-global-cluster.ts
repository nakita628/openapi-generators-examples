import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      '<p>Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalClusterIdentifier: type('string'),
      Action: type("'DeleteGlobalCluster'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeleteGlobalCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
