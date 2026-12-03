import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      LaunchTemplateId: z.string().exactOptional(),
      LaunchTemplateName: z
        .string()
        .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .min(3)
        .max(128)
        .exactOptional(),
      LaunchTemplateVersion: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      Action: z.literal('DeleteLaunchTemplateVersions'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeleteLaunchTemplateVersions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
