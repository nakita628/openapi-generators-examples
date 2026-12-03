import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteApplication = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteApplication',
    description:
      '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TerminateEnvByForce?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteApplication'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteApplication = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteApplication',
    description:
      '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteApplication'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
