import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteCustomVerificationEmailTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCustomVerificationEmailTemplate',
    description:
      '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TemplateName: v.string(),
      Action: v.literal('DeleteCustomVerificationEmailTemplate'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCustomVerificationEmailTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCustomVerificationEmailTemplate',
    description:
      '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteCustomVerificationEmailTemplate'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
