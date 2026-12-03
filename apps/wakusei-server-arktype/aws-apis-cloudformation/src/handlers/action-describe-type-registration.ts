import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeTypeRegistration = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTypeRegistration',
    description:
      "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      RegistrationToken: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DescribeTypeRegistration'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTypeRegistration = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTypeRegistration',
    description:
      "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeTypeRegistration'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
