import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTemplateRouter = t.router({
  getActionCreateTemplate: t.procedure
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
        Action: z.literal('CreateTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTemplate: t.procedure
    .input(z.object({ Action: z.literal('CreateTemplate'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
