import { os } from '@orpc/server'
import * as v from 'valibot'

export const patchGlobalSettings = os
  .route({
    method: 'PATCH',
    path: '/global-settings',
    description:
      'Updates whether the Amazon Web Services account is opted into organization sharing features.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        OrganizationSharingStatus: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description('The status of organization sharing settings.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
