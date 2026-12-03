import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MetadataSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionOutputSchema,
  TransactionalTemplatesTemplateLeanSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      z.object({
        generations: z
          .enum(['legacy', 'dynamic', 'legacy,dynamic'])
          .default('legacy')
          .exactOptional(),
        page_size: z.number().min(1).max(200),
        page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: MetadataSchema.exactOptional(),
        result: z
          .array(TransactionalTemplatesTemplateLeanSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(
      z
        .object({
          generation: z
            .enum(['legacy', 'dynamic'])
            .default('legacy')
            .meta({ description: 'Defines whether the template supports dynamic replacement.' })
            .exactOptional(),
          name: z
            .string()
            .max(100)
            .meta({ description: 'The name for the new transactional template.' }),
        })
        .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(TransactionalTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'The name for the new transactional template.' })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'The name of the transactional template.' })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersions: t.procedure
    .input(
      z.object({
        template_id: z.uuid(),
        active: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          })
          .exactOptional(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({
            description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the transactional template version.' }),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({
            description:
              'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'Subject of the new transactional template version.' }),
        test_data: z
          .string()
          .meta({
            description:
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
    .output(TransactionalTemplateVersionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      z.object({
        template_id: z.uuid(),
        version_id: z.uuid(),
        active: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          })
          .exactOptional(),
        editor: z
          .enum(['code', 'design'])
          .meta({ description: 'The editor used in the UI.' })
          .exactOptional(),
        generate_plain_content: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          })
          .exactOptional(),
        html_content: z
          .string()
          .max(1048576)
          .meta({
            description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the transactional template version.' }),
        plain_content: z
          .string()
          .max(1048576)
          .default('<generated from html_content if left empty>')
          .meta({
            description:
              'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          })
          .exactOptional(),
        subject: z
          .string()
          .max(255)
          .meta({ description: 'Subject of the new transactional template version.' }),
        test_data: z
          .string()
          .meta({
            description:
              'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          })
          .exactOptional(),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersionsVersionIdActivate: t.procedure
    .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
