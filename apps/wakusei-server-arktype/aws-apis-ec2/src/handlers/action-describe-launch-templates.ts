import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, LaunchTemplateIdSchema, LaunchTemplateNameSchema } from '../components'

export const getActionDescribeLaunchTemplates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLaunchTemplates',
    description: 'Describes one or more launch templates.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LaunchTemplateId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LaunchTemplateIdSchema).and('unknown')).array(),
      ),
      'LaunchTemplateName?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LaunchTemplateNameSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      Action: type("'DescribeLaunchTemplates'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLaunchTemplates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLaunchTemplates',
    description: 'Describes one or more launch templates.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeLaunchTemplates'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
