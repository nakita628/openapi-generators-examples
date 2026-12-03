import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionCreateDBClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBClusterSnapshot',
    description: 'Creates a snapshot of a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterSnapshotIdentifier: type('string'),
      DBClusterIdentifier: type('string'),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateDBClusterSnapshot'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'CreateDBClusterSnapshot'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
