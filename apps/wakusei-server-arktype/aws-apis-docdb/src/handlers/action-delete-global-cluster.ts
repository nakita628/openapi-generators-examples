import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      GlobalClusterIdentifier: type('string')
        .and(/[A-Za-z][0-9A-Za-z-:._]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteGlobalCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
