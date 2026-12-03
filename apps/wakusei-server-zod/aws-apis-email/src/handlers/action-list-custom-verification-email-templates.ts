import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListCustomVerificationEmailTemplates = os
  .route({
    method: 'GET',
    path: '/#Action=ListCustomVerificationEmailTemplates',
    description:
      '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      Action: z.literal('ListCustomVerificationEmailTemplates'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListCustomVerificationEmailTemplates = os
  .route({
    method: 'POST',
    path: '/#Action=ListCustomVerificationEmailTemplates',
    description:
      '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListCustomVerificationEmailTemplates'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
