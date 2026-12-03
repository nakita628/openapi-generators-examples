import { os } from '@orpc/server'
import { type } from 'arktype'
import { RemoveSourceServerActionResponseSchema } from '../components'

export const postRemoveSourceServerAction = os
  .route({
    method: 'POST',
    path: '/RemoveSourceServerAction',
    description: 'Remove source server post migration custom action.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Source server post migration custom action ID to remove.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID of the post migration custom action to remove.'),
    }),
  )
  .output(RemoveSourceServerActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
