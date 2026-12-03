import { os } from '@orpc/server'
import * as z from 'zod'

export const patchGlobalSettings = os
  .route({
    method: 'PATCH',
    path: '/global-settings',
    description:
      'Updates whether the Amazon Web Services account is opted into organization sharing features.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OrganizationSharingStatus: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({ description: 'The status of organization sharing settings.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
