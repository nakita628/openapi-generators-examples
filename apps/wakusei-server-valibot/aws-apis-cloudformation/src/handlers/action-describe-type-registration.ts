import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeTypeRegistration = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTypeRegistration',
    description:
      "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      RegistrationToken: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      Action: v.literal('DescribeTypeRegistration'),
      Version: v.literal('2010-05-15'),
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
  .input(
    v.object({ Action: v.literal('DescribeTypeRegistration'), Version: v.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
