import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        template_id: v.string(),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
            ),
          ),
        ),
        email_address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
            ),
          ),
        ),
        skip_notification: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
          ),
        ),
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
    .input(v.object({ template_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesTemplateId: t.procedure
    .input(v.object({ template_id: v.string(), file_type: v.optional(v.picklist(['pdf', 'zip'])) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsDataUriTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(FileResponseDataUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsFileUrlTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        force_download: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(FileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .output(TemplateGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateList: t.procedure
    .input(
      v.object({
        account_id: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        query: v.optional(v.string()),
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateRemoveUserTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
            ),
          ),
        ),
        email_address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
            ),
          ),
        ),
      }),
    )
    .output(TemplateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateUpdateFilesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description("Client id of the app you're using to update this template."),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(v.file()),
            v.description(
              'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        file_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5000)),
            v.description('The new default template email message.'),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The new default template email subject.'),
          ),
        ),
        test_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      }),
    )
    .output(TemplateUpdateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
