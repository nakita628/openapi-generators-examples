import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSwapEnvironmentCNAMEs = os
  .route({
    method: 'GET',
    path: '/#Action=SwapEnvironmentCNAMEs',
    description: 'Swaps the CNAMEs of two environments.',
    successDescription: 'Success',
  })
  .input(
    type({
      'SourceEnvironmentId?': type('string'),
      'SourceEnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'DestinationEnvironmentId?': type('string'),
      'DestinationEnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'SwapEnvironmentCNAMEs'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSwapEnvironmentCNAMEs = os
  .route({
    method: 'POST',
    path: '/#Action=SwapEnvironmentCNAMEs',
    description: 'Swaps the CNAMEs of two environments.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SwapEnvironmentCNAMEs'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
