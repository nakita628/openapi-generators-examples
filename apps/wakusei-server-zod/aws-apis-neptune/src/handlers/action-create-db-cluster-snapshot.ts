import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateDBClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBClusterSnapshot',
    description: 'Creates a snapshot of a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterSnapshotIdentifier: z.string(),
      DBClusterIdentifier: z.string(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateDBClusterSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBClusterSnapshot',
    description: 'Creates a snapshot of a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
