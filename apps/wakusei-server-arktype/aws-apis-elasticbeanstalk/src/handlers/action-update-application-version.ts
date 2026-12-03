import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateApplicationVersion = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplicationVersion',
    description:
      '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      VersionLabel: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      Action: type("'UpdateApplicationVersion'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateApplicationVersion = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateApplicationVersion',
    description:
      '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdateApplicationVersion'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
