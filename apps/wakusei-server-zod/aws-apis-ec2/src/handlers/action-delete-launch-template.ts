import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchTemplate',
    description:
      'Deletes a launch template. Deleting a launch template deletes all of its versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      LaunchTemplateId: z.string().exactOptional(),
      LaunchTemplateName: z
        .string()
        .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .min(3)
        .max(128)
        .exactOptional(),
      Action: z.literal('DeleteLaunchTemplate'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLaunchTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLaunchTemplate',
    description:
      'Deletes a launch template. Deleting a launch template deletes all of its versions.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteLaunchTemplate'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
