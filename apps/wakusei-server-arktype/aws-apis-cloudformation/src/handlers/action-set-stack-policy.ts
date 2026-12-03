import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetStackPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=SetStackPolicy',
    description: 'Sets a stack policy for a specified stack.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string'),
      'StackPolicyBody?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'StackPolicyURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
      Action: type("'SetStackPolicy'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetStackPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=SetStackPolicy',
    description: 'Sets a stack policy for a specified stack.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetStackPolicy'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
