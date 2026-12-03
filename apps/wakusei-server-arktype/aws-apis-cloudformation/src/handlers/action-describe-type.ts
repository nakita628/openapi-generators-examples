import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeType = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeType',
    description:
      '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
      'TypeName?': type('string')
        .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
      'Arn?': type('string')
        .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'VersionId?': type('string')
        .and(/[A-Za-z0-9-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'PublisherId?': type('string')
        .and(/[0-9a-zA-Z]{12,40}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'PublicVersionNumber?': type('string')
        .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
      Action: type("'DescribeType'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeType = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeType',
    description:
      '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeType'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
