import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionStartDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=StartDBCluster',
    description:
      'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      Action: type("'StartDBCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=StartDBCluster',
    description:
      'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StartDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
