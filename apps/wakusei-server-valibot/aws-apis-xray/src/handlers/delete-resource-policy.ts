import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteResourcePolicyResultSchema } from '../components'

export const postDeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/DeleteResourcePolicy',
    description: 'Deletes a resource policy from the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PolicyName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The name of the resource policy to delete.'),
      ),
      PolicyRevisionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
          ),
        ),
      ),
    }),
  )
  .output(DeleteResourcePolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
