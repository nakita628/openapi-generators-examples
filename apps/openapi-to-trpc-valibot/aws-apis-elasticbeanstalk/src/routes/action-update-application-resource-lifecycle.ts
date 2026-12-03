import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationVersionLifecycleConfigSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateApplicationResourceLifecycleRouter = t.router({
  getActionUpdateApplicationResourceLifecycle: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ResourceLifecycleConfig: v.pipe(
          v.partial(
            v.object({
              ServiceRole: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                  ),
                ),
              ]),
              VersionLifecycleConfig: v.intersect([
                ApplicationVersionLifecycleConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Defines lifecycle settings for application versions.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
          ),
        ),
        Action: v.literal('UpdateApplicationResourceLifecycle'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateApplicationResourceLifecycle: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateApplicationResourceLifecycle'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
