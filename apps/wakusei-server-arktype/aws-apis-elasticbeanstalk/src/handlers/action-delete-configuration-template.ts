import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteConfigurationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteConfigurationTemplate',
    description:
      "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Action: type("'DeleteConfigurationTemplate'"),
      Version: type("'2010-12-01'"),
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
  .input(type({ Action: type("'DeleteConfigurationTemplate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
