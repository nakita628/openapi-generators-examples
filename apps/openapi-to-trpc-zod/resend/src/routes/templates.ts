import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'The name of the template.' }).exactOptional(),
        alias: z.string().meta({ description: 'The alias of the template.' }).exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
          })
          .exactOptional(),
        subject: z.string().meta({ description: 'Email subject.' }).exactOptional(),
        reply_to: z
          .array(z.string())
          .meta({ description: 'Reply-to email addresses.' })
          .exactOptional(),
        html: z.string().meta({ description: 'The HTML version of the template.' }).exactOptional(),
        text: z
          .string()
          .meta({ description: 'The plain text version of the template.' })
          .exactOptional(),
        variables: z.array(TemplateVariableInputSchema).exactOptional(),
      }),
    )
    .output(UpdateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdPublish: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PublishTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdDuplicate: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DuplicateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
