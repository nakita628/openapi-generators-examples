import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLaunchTemplate',
    description:
      'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      LaunchTemplateId: z.string().exactOptional(),
      LaunchTemplateName: z
        .string()
        .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .min(3)
        .max(128)
        .exactOptional(),
      SetDefaultVersion: z.string().exactOptional(),
      Action: z.literal('ModifyLaunchTemplate'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyLaunchTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyLaunchTemplate',
    description:
      'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyLaunchTemplate'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
