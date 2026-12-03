import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The Amazon Resource Name (ARN) of the replication set to update.'),
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      deletionProtected: type('boolean').describe(
        'Specifies if deletion protection is turned on or off in your account. ',
      ),
    }),
  )
  .output(UpdateDeletionProtectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
