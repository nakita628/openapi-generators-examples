import { os } from '@orpc/server'
import * as z from 'zod'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../components'

export const getActionUpdateTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateTemplate',
    description:
      '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Template: z
        .object({
          TemplateName: z.intersection(
            TemplateNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
              }),
          ),
          SubjectPart: z
            .intersection(
              SubjectPartSchema,
              z.any().meta({ description: 'The subject line of the email.' }),
            )
            .exactOptional(),
          TextPart: z
            .intersection(
              TextPartSchema,
              z
                .any()
                .meta({
                  description:
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                }),
            )
            .exactOptional(),
          HtmlPart: z
            .intersection(
              HtmlPartSchema,
              z.any().meta({ description: 'The HTML body of the email.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        }),
      Action: z.literal('UpdateTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateTemplate',
    description:
      '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateTemplate'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
