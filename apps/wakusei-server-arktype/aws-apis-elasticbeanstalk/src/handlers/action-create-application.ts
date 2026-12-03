import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationVersionLifecycleConfigSchema, StringSchema, TagSchema } from '../components'

export const getActionCreateApplication = os
  .route({
    method: 'GET',
    path: '/#Action=CreateApplication',
    description:
      'Creates an application that has one configuration template named <code>default</code> and no application versions.',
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
      'ResourceLifecycleConfig?': type({
        'ServiceRole?': type(StringSchema).and(
          type('unknown').describe(
            "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
          ),
        ),
        'VersionLifecycleConfig?': type(ApplicationVersionLifecycleConfigSchema).and(
          type('unknown').describe('Defines lifecycle settings for application versions.'),
        ),
      }).describe(
        'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: type("'CreateApplication'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateApplication = os
  .route({
    method: 'POST',
    path: '/#Action=CreateApplication',
    description:
      'Creates an application that has one configuration template named <code>default</code> and no application versions.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateApplication'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
