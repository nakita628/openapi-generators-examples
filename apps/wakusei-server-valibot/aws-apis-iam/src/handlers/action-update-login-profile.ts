import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateLoginProfile = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateLoginProfile',
    description:
      '<p>Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to change the password for any IAM user. Use <a>ChangePassword</a> to change your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about modifying passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      Password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
      PasswordResetRequired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('UpdateLoginProfile'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateLoginProfile = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateLoginProfile',
    description:
      '<p>Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the <b>Users</b> page in the IAM console to change the password for any IAM user. Use <a>ChangePassword</a> to change your own password in the <b>My Security Credentials</b> page in the Amazon Web Services Management Console.</p> <p>For more information about modifying passwords, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_ManagingLogins.html">Managing passwords</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('UpdateLoginProfile'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
