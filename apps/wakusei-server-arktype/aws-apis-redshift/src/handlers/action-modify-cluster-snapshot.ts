import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshot',
    description:
      '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SnapshotIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyClusterSnapshot'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterSnapshot',
    description:
      '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyClusterSnapshot'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
