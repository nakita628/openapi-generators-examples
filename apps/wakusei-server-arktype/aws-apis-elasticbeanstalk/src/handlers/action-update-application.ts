import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateApplication = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplication',
    description:
      '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      Action: type("'UpdateApplication'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateApplication = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateApplication',
    description:
      '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdateApplication'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
