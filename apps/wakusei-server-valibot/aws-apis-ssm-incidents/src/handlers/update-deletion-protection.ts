import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdateDeletionProtectionOutputSchema } from '../components'

export const postUpdateDeletionProtection = os
  .route({
    method: 'POST',
    path: '/updateDeletionProtection',
    description:
      'Update deletion protection to either allow or deny deletion of the final Region in a replication set.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description('The Amazon Resource Name (ARN) of the replication set to update.'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        ),
      ),
      deletionProtected: v.pipe(
        v.boolean(),
        v.description('Specifies if deletion protection is turned on or off in your account. '),
      ),
    }),
  )
  .output(UpdateDeletionProtectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
