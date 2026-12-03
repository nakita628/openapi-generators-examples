import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGlobalCluster',
    description:
      'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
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
      'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteGlobalCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
