import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteConfigurationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteConfigurationTemplate',
    description:
      "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Action: v.literal('DeleteConfigurationTemplate'),
      Version: v.literal('2010-12-01'),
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
    v.object({
      Action: v.literal('DeleteConfigurationTemplate'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
