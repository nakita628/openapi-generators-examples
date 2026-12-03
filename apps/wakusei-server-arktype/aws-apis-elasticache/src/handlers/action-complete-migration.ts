import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCompleteMigration = os
  .route({
    method: 'GET',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReplicationGroupId: type('string'),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CompleteMigration'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCompleteMigration = os
  .route({
    method: 'POST',
    path: '/#Action=CompleteMigration',
    description: 'Complete the migration of data.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CompleteMigration'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
