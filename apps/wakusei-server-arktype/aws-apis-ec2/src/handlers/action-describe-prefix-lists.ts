import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, PrefixListResourceIdSchema } from '../components'

export const getActionDescribePrefixLists = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePrefixLists',
    description:
      '<p>Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service.</p> <p>We recommend that you use <a>DescribeManagedPrefixLists</a> instead.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      'PrefixListId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PrefixListResourceIdSchema).and('unknown')).array(),
      ),
      Action: type("'DescribePrefixLists'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePrefixLists = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePrefixLists',
    description:
      '<p>Describes available Amazon Web Services services in a prefix list format, which includes the prefix list name and prefix list ID of the service and the IP address range for the service.</p> <p>We recommend that you use <a>DescribeManagedPrefixLists</a> instead.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribePrefixLists'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
