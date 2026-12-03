import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The Amazon Resource Name (ARN) of the replication set to update.' }),
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      deletionProtected: z
        .boolean()
        .meta({
          description: 'Specifies if deletion protection is turned on or off in your account. ',
        }),
    }),
  )
  .output(UpdateDeletionProtectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
