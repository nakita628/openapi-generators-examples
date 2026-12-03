import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionStopStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=StopStackSetOperation',
    description:
      'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'StopStackSetOperation'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStopStackSetOperation = os
  .route({
    method: 'POST',
    path: '/#Action=StopStackSetOperation',
    description:
      'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StopStackSetOperation'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
