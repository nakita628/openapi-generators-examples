import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteResourcePolicyResultSchema } from '../components'

export const postDeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/DeleteResourcePolicy',
    description: 'Deletes a resource policy from the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the resource policy to delete.'),
      'PolicyRevisionId?': type('string').describe(
        'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
      ),
    }),
  )
  .output(DeleteResourcePolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
