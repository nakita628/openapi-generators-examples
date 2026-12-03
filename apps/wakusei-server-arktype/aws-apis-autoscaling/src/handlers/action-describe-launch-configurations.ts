import { os } from '@orpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeLaunchConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLaunchConfigurations',
    description: 'Gets information about the launch configurations in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LaunchConfigurationNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DescribeLaunchConfigurations'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLaunchConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLaunchConfigurations',
    description: 'Gets information about the launch configurations in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeLaunchConfigurations'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
