import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const getActionCreateDBClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBClusterSnapshot',
    description: 'Creates a snapshot of a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterSnapshotIdentifier: v.string(),
      DBClusterIdentifier: v.string(),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateDBClusterSnapshot'),
      Version: v.literal('2014-10-31'),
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
    v.object({ Action: v.literal('CreateDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
