import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetCustomVerificationEmailTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=GetCustomVerificationEmailTemplate',
    description:
      '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TemplateName: z.string(),
      Action: z.literal('GetCustomVerificationEmailTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetCustomVerificationEmailTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=GetCustomVerificationEmailTemplate',
    description:
      '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetCustomVerificationEmailTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
