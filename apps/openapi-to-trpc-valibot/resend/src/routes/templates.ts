import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  TemplateSchema,
  TemplateVariableInputSchema,
  UpdateTemplateResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListTemplatesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(CreateTemplateRequestSchema)
    .output(CreateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the template.'))),
        alias: v.optional(v.pipe(v.string(), v.description('The alias of the template.'))),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
            ),
          ),
        ),
        subject: v.optional(v.pipe(v.string(), v.description('Email subject.'))),
        reply_to: v.optional(
          v.pipe(v.array(v.string()), v.description('Reply-to email addresses.')),
        ),
        html: v.optional(v.pipe(v.string(), v.description('The HTML version of the template.'))),
        text: v.optional(
          v.pipe(v.string(), v.description('The plain text version of the template.')),
        ),
        variables: v.optional(v.array(TemplateVariableInputSchema)),
      }),
    )
    .output(UpdateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdPublish: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PublishTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdDuplicate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DuplicateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
