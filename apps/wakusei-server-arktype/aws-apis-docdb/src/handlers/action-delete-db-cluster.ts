import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBCluster',
    description:
      "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'FinalDBSnapshotIdentifier?': type('string'),
      Action: type("'DeleteDBCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBCluster',
    description:
      "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
