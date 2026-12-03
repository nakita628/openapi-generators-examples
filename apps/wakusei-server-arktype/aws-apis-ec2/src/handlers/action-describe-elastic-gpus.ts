import { os } from '@orpc/server'
import { type } from 'arktype'
import { ElasticGpuIdSchema, FilterSchema } from '../components'

export const getActionDescribeElasticGpus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeElasticGpus',
    description:
      'Describes the Elastic Graphics accelerator associated with your instances. For more information about Elastic Graphics, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-graphics.html">Amazon Elastic Graphics</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ElasticGpuId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ElasticGpuIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        .to('number.integer >= 10 & number.integer <= 1000'),
      'NextToken?': type('string'),
      Action: type("'DescribeElasticGpus'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeElasticGpus = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeElasticGpus',
    description:
      'Describes the Elastic Graphics accelerator associated with your instances. For more information about Elastic Graphics, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-graphics.html">Amazon Elastic Graphics</a>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeElasticGpus'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
