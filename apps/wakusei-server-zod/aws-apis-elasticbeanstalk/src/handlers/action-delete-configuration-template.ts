import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteConfigurationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteConfigurationTemplate',
    description:
      "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      TemplateName: z.string().min(1).max(100),
      Action: z.literal('DeleteConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteConfigurationTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteConfigurationTemplate',
    description:
      "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
