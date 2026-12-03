import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRestoreManagedPrefixListVersion = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreManagedPrefixListVersion',
    description:
      'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PrefixListId: type('string'),
      PreviousVersion: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      CurrentVersion: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'RestoreManagedPrefixListVersion'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreManagedPrefixListVersion = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreManagedPrefixListVersion',
    description:
      'Restores the entries from a previous version of a managed prefix list to a new version of the prefix list.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RestoreManagedPrefixListVersion'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
