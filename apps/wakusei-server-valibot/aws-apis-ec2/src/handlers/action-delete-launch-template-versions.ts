import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionDeleteLaunchTemplateVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchTemplateVersions',
    description:
      'Deletes one or more versions of a launch template. You cannot delete the default version of a launch template; you must first assign a different version as the default. If the default version is the only version for the launch template, you must delete the entire launch template using <a>DeleteLaunchTemplate</a>.',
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
      LaunchTemplateVersion: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      Action: v.literal('DeleteLaunchTemplateVersions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLaunchTemplateVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLaunchTemplateVersions',
    description:
      'Deletes one or more versions of a launch template. You cannot delete the default version of a launch template; you must first assign a different version as the default. If the default version is the only version for the launch template, you must delete the entire launch template using <a>DeleteLaunchTemplate</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteLaunchTemplateVersions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
