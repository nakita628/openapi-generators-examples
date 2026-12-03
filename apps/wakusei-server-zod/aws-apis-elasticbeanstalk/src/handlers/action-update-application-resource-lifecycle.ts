import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationVersionLifecycleConfigSchema, StringSchema } from '../components'

export const getActionUpdateApplicationResourceLifecycle = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplicationResourceLifecycle',
    description: 'Modifies lifecycle settings for an application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      ResourceLifecycleConfig: z
        .object({
          ServiceRole: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                }),
            )
            .exactOptional(),
          VersionLifecycleConfig: z
            .intersection(
              ApplicationVersionLifecycleConfigSchema,
              z.any().meta({ description: 'Defines lifecycle settings for application versions.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
        }),
      Action: z.literal('UpdateApplicationResourceLifecycle'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateApplicationResourceLifecycle = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateApplicationResourceLifecycle',
    description: 'Modifies lifecycle settings for an application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateApplicationResourceLifecycle'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
