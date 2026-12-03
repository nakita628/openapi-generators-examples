import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSwitchoverReadReplica = os
  .route({
    method: 'GET',
    path: '/#Action=SwitchoverReadReplica',
    description:
      'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      Action: type("'SwitchoverReadReplica'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSwitchoverReadReplica = os
  .route({
    method: 'POST',
    path: '/#Action=SwitchoverReadReplica',
    description:
      'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SwitchoverReadReplica'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
