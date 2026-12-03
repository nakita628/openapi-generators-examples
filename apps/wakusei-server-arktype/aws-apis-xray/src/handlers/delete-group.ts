import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteGroupResultSchema } from '../components'

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/DeleteGroup',
    description: 'Deletes a group resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN of the group that was generated on creation.'),
    }),
  )
  .output(DeleteGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
