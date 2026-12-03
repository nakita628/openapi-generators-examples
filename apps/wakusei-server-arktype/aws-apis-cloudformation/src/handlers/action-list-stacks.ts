import { os } from '@orpc/server'
import { type } from 'arktype'
import { StackStatusSchema } from '../components'

export const getActionListStacks = os
  .route({
    method: 'GET',
    path: '/#Action=ListStacks',
    description:
      'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'StackStatusFilter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StackStatusSchema).array(),
      ),
      Action: type("'ListStacks'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListStacks = os
  .route({
    method: 'POST',
    path: '/#Action=ListStacks',
    description:
      'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      Action: type("'ListStacks'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
