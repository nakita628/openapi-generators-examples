import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteResourcePolicyResultSchema } from '../components'

export const postDeleteResourcePolicy = os
  .route({
    method: 'POST',
    path: '/DeleteResourcePolicy',
    description: 'Deletes a resource policy from the target Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the resource policy to delete.' }),
      PolicyRevisionId: z
        .string()
        .meta({
          description:
            'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        })
        .exactOptional(),
    }),
  )
  .output(DeleteResourcePolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
