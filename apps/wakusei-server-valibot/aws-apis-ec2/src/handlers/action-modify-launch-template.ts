import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLaunchTemplate',
    description:
      'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      LaunchTemplateId: v.optional(v.string()),
      LaunchTemplateName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
          v.minCodePoints(3),
          v.maxCodePoints(128),
        ),
      ),
      SetDefaultVersion: v.optional(v.string()),
      Action: v.literal('ModifyLaunchTemplate'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ModifyLaunchTemplate'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
