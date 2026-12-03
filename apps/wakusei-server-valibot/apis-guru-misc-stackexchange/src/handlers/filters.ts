import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFiltersCreate = os
  .route({
    method: 'GET',
    path: '/filters/create',
    description:
      'Creates a new filter given a list of includes, excludes, a base filter, and whether or not this filter should be "unsafe".\n \nFilter "safety" is defined as follows. Any string returned as a result of an API call with a safe filter will be inline-able into HTML without script-injection concerns. That is to say, no additional sanitizing (encoding, HTML tag stripping, etc.) will be necessary on returned strings. Applications that wish to handle sanitizing themselves should create an unsafe filter. All filters are safe by default, under the assumption that double-encoding bugs are more desirable than script injections.\n \nIf no base filter is specified, the default filter is assumed. When building a filter from scratch, the none built-in filter is useful.\n \nWhen the size of the parameters being sent to this method grows to large, problems can occur. This method will accept POST requests to mitigate this.\n \nIt is not expected that many applications will call this method at runtime, filters should be pre-calculated and "baked in" in the common cases. Furthermore, there are a number of built-in filters which cover common use cases.\n \nThis method returns a single filter.\n',
  })
  .input(
    v.object({
      base: v.optional(v.string()),
      exclude: v.optional(v.string()),
      include: v.optional(v.string()),
      unsafe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiltersFilters = os
  .route({
    method: 'GET',
    path: '/filters/{filters}',
    description:
      'Returns the fields included by the given filters, and the "safeness" of those filters.\n \nIt is not expected that this method will be consumed by many applications at runtime, it is provided to aid in debugging.\n \n{filters} can contain up to 20 semicolon delimited filters. Filters are obtained via calls to /filters/create, or by using a built-in filter.\n \nThis method returns a list of filters.\n',
  })
  .input(v.object({ filters: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
