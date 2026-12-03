import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetTypeDefaultVersion = os
  .route({
    method: 'GET',
    path: '/#Action=SetTypeDefaultVersion',
    description:
      'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'SetTypeDefaultVersion'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetTypeDefaultVersion = os
  .route({
    method: 'POST',
    path: '/#Action=SetTypeDefaultVersion',
    description:
      'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetTypeDefaultVersion'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
