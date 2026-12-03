import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyClusterDbRevision = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterDbRevision',
    description:
      'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      RevisionTarget: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'ModifyClusterDbRevision'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterDbRevision = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterDbRevision',
    description:
      'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyClusterDbRevision'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
