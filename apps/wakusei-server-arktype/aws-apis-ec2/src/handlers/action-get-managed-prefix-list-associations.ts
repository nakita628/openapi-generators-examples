import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetManagedPrefixListAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=GetManagedPrefixListAssociations',
    description:
      'Gets information about the resources that are associated with the specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PrefixListId: type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 255'),
      'NextToken?': type('string'),
      Action: type("'GetManagedPrefixListAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetManagedPrefixListAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=GetManagedPrefixListAssociations',
    description:
      'Gets information about the resources that are associated with the specified managed prefix list.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'GetManagedPrefixListAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
