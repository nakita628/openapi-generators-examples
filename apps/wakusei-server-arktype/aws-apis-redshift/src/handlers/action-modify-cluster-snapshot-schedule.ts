import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyClusterSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshotSchedule',
    description: 'Modifies a snapshot schedule for a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ScheduleIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'DisassociateSchedule?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      Action: type("'ModifyClusterSnapshotSchedule'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterSnapshotSchedule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterSnapshotSchedule',
    description: 'Modifies a snapshot schedule for a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyClusterSnapshotSchedule'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
