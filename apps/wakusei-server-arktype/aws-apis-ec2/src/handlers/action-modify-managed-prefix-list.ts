import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

export const getActionModifyManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyManagedPrefixList',
    description:
      '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PrefixListId: type('string'),
      'CurrentVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PrefixListName?': type('string'),
      'AddEntry?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AddPrefixListEntrySchema).array()).and(type('0 <= unknown[] <= 100')),
      ),
      'RemoveEntry?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RemovePrefixListEntrySchema).array()).and(type('0 <= unknown[] <= 100')),
      ),
      'MaxEntries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'ModifyManagedPrefixList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyManagedPrefixList',
    description:
      '<p>Modifies the specified managed prefix list.</p> <p>Adding or removing entries in a prefix list creates a new version of the prefix list. Changing the name of the prefix list does not affect the version.</p> <p>If you specify a current version number that does not match the true current version number, the request fails.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyManagedPrefixList'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
