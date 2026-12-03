import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchTemplate',
    description:
      'Deletes a launch template. Deleting a launch template deletes all of its versions.',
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
      LaunchTemplateId: v.optional(v.string()),
      LaunchTemplateName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
          v.minCodePoints(3),
          v.maxCodePoints(128),
        ),
      ),
      Action: v.literal('DeleteLaunchTemplate'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteLaunchTemplate'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
