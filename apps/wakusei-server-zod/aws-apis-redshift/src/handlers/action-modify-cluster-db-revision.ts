import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyClusterDbRevision = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterDbRevision',
    description:
      'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      RevisionTarget: z.string().max(2147483647),
      Action: z.literal('ModifyClusterDbRevision'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('ModifyClusterDbRevision'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
