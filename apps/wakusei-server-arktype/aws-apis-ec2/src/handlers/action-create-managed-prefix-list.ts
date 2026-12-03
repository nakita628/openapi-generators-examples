import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../components'

export const getActionCreateManagedPrefixList = os
  .route({
    method: 'GET',
    path: '/#Action=CreateManagedPrefixList',
    description:
      'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PrefixListName: type('string'),
      'Entry?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AddPrefixListEntrySchema).array()).and(type('0 <= unknown[] <= 100')),
      ),
      MaxEntries: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      AddressFamily: type('string'),
      'ClientToken?': type('string'),
      Action: type("'CreateManagedPrefixList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateManagedPrefixList = os
  .route({
    method: 'POST',
    path: '/#Action=CreateManagedPrefixList',
    description:
      'Creates a managed prefix list. You can specify one or more entries for the prefix list. Each entry consists of a CIDR block and an optional description.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateManagedPrefixList'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
