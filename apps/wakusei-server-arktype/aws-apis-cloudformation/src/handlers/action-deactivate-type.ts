import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeactivateType = os
  .route({
    method: 'GET',
    path: '/#Action=DeactivateType',
    description:
      "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      Action: type("'DeactivateType'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeactivateType = os
  .route({
    method: 'POST',
    path: '/#Action=DeactivateType',
    description:
      "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeactivateType'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
