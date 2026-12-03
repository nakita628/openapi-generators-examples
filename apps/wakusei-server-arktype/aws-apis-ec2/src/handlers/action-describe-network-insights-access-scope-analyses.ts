import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsAccessScopeAnalysisIdSchema } from '../components'

export const getActionDescribeNetworkInsightsAccessScopeAnalyses = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    description: 'Describes the specified Network Access Scope analyses.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NetworkInsightsAccessScopeAnalysisId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NetworkInsightsAccessScopeAnalysisIdSchema).and('unknown')).array(),
      ),
      'NetworkInsightsAccessScopeId?': type('string'),
      'AnalysisStartTimeBegin?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'AnalysisStartTimeEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
        .to('number.integer >= 1 & number.integer <= 100'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInsightsAccessScopeAnalyses'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsAccessScopeAnalyses = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    description: 'Describes the specified Network Access Scope analyses.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeNetworkInsightsAccessScopeAnalyses'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
