import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyClusterDbRevision = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterDbRevision',
    description:
      'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      RevisionTarget: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('ModifyClusterDbRevision'),
      Version: v.literal('2012-12-01'),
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
  .input(
    v.object({ Action: v.literal('ModifyClusterDbRevision'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
