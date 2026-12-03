import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLaunchTemplate',
    description:
      'Deletes a launch template. Deleting a launch template deletes all of its versions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LaunchTemplateId?': type('string'),
      'LaunchTemplateName?': type('string')
        .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DeleteLaunchTemplate'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteLaunchTemplate'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
