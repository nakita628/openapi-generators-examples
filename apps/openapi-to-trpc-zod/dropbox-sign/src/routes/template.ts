import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FileResponseDataUriSchema,
  FileResponseSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateCreateRequestSchema,
  TemplateCreateResponseSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateUpdateFilesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const templateRouter = t.router({
  postTemplateAddUserTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
          })
          .exactOptional(),
        email_address: z
          .email()
          .meta({
            description:
              'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
          })
          .exactOptional(),
        skip_notification: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateCreate: t.procedure
    .input(TemplateCreateRequestSchema)
    .output(TemplateCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateCreateEmbeddedDraft: t.procedure
    .input(TemplateCreateEmbeddedDraftRequestSchema)
    .output(TemplateCreateEmbeddedDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateDeleteTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesTemplateId: t.procedure
    .input(z.object({ template_id: z.string(), file_type: z.enum(['pdf', 'zip']).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsDataUriTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(FileResponseDataUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsFileUrlTemplateId: t.procedure
    .input(
      z.object({ template_id: z.string(), force_download: z.int().default(1).exactOptional() }),
    )
    .output(FileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .output(TemplateGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateList: t.procedure
    .input(
      z.object({
        account_id: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        page_size: z.int().min(1).max(100).default(20).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateRemoveUserTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        account_id: z
          .string()
          .meta({
            description:
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          })
          .exactOptional(),
        email_address: z
          .email()
          .meta({
            description:
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateUpdateFilesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        client_id: z
          .string()
          .meta({ description: "Client id of the app you're using to update this template." })
          .exactOptional(),
        files: z
          .array(z.file())
          .meta({
            description:
              'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        file_urls: z
          .array(z.string())
          .meta({
            description:
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          })
          .exactOptional(),
        message: z
          .string()
          .max(5000)
          .meta({ description: 'The new default template email message.' })
          .exactOptional(),
        subject: z
          .string()
          .max(100)
          .meta({ description: 'The new default template email subject.' })
          .exactOptional(),
        test_mode: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateUpdateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
