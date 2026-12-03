import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ImageIdSchema } from '../components'

export const getActionDescribeFastLaunchImages = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFastLaunchImages',
    description: 'Describe details for Windows AMIs that are configured for faster launching.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ImageId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ImageIdSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'NextToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeFastLaunchImages'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeFastLaunchImages = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeFastLaunchImages',
    description: 'Describe details for Windows AMIs that are configured for faster launching.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeFastLaunchImages'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
