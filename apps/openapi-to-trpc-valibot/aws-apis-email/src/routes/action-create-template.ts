import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Template: v.pipe(
          v.object({
            TemplateName: v.intersect([
              TemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                ),
              ),
            ]),
            SubjectPart: v.optional(
              v.intersect([
                SubjectPartSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
            ),
            TextPart: v.optional(
              v.intersect([
                TextPartSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
            ),
            HtmlPart: v.optional(
              v.intersect([
                HtmlPartSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            ),
          }),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
        Action: v.literal('CreateTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTemplate: t.procedure
    .input(v.object({ Action: v.literal('CreateTemplate'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
