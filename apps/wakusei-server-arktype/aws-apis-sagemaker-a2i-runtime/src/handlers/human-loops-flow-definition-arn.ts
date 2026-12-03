import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListHumanLoopsResponseSchema } from '../components'

export const getHumanLoopsFlowDefinitionArn = os
  .route({
    method: 'GET',
    path: '/human-loops#FlowDefinitionArn',
    description:
      'Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CreationTimeAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'CreationTimeBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      FlowDefinitionArn: type('string')
        .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'SortOrder?': type("'Ascending' | 'Descending'"),
      'NextToken?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ListHumanLoopsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
