import { os } from '@orpc/server'
import { type } from 'arktype'

export const patchGlobalSettings = os
  .route({
    method: 'PATCH',
    path: '/global-settings',
    description:
      'Updates whether the Amazon Web Services account is opted into organization sharing features.',
    successDescription: 'Success',
  })
  .input(
    type({
      'OrganizationSharingStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The status of organization sharing settings.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
