import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../components'

export const getActionCreateTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTemplate',
    description:
      '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Template: type({
        TemplateName: type(TemplateNameSchema).and(
          type('unknown').describe(
            'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
          ),
        ),
        'SubjectPart?': type(SubjectPartSchema).and(
          type('unknown').describe('The subject line of the email.'),
        ),
        'TextPart?': type(TextPartSchema).and(
          type('unknown').describe(
            'The email body that will be visible to recipients whose email clients do not display HTML.',
          ),
        ),
        'HtmlPart?': type(HtmlPartSchema).and(
          type('unknown').describe('The HTML body of the email.'),
        ),
      }).describe(
        'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      ),
      Action: type("'CreateTemplate'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTemplate',
    description:
      '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTemplate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
