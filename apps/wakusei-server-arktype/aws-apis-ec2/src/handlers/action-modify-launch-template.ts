import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLaunchTemplate',
    description:
      'Modifies a launch template. You can specify which version of the launch template to set as the default version. When launching an instance, the default version applies when a launch template version is not specified.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      'LaunchTemplateId?': type('string'),
      'LaunchTemplateName?': type('string')
        .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'SetDefaultVersion?': type('string'),
      Action: type("'ModifyLaunchTemplate'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyLaunchTemplate'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
