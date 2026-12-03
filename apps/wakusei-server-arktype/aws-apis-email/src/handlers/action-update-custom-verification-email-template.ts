import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateCustomVerificationEmailTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateCustomVerificationEmailTemplate',
    description:
      '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TemplateName: type('string'),
      'FromEmailAddress?': type('string'),
      'TemplateSubject?': type('string'),
      'TemplateContent?': type('string'),
      'SuccessRedirectionURL?': type('string'),
      'FailureRedirectionURL?': type('string'),
      Action: type("'UpdateCustomVerificationEmailTemplate'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateCustomVerificationEmailTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateCustomVerificationEmailTemplate',
    description:
      '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'UpdateCustomVerificationEmailTemplate'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
