import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const emailRouter = t.router({
  putEmailAddressVerifyEmailAddressIdSend: t.procedure
    .input(v.object({ email_address_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailAddressVerifyEmailAddressIdVerifyActivationToken: t.procedure
    .input(v.object({ email_address_id: v.number(), activation_token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailAddresses: t.procedure
    .input(
      v.pipe(
        v.object({
          Body: v.optional(
            v.pipe(v.string(), v.description('{\n    "email_address" : "test222@user.com"\n}')),
          ),
          email_address: v.pipe(v.string(), v.description('Your email.')),
        }),
        v.metadata({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(v.object({ email_address_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailHistoryExportFilenameFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailMasterTemplatesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailMasterTemplatesCategoriesCategoryId: t.procedure
    .input(v.object({ category_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: t.procedure
    .input(v.object({ category_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailPrice: t.procedure
    .input(
      v.pipe(
        v.object({
          attachments: v.pipe(
            v.array(v.any()),
            v.description('The attachments of the email. See sample request for more details.'),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. See sample request for more details.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. See sample request for more details.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address id."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          subject: v.pipe(v.string(), v.description('The subject of the email.')),
          to: v.pipe(
            v.array(v.any()),
            v.description('The recipients of the email. See sample request for more details.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              attachments: [
                {
                  content: '<string>',
                  content_id: '<string>',
                  disposition: '<string>',
                  filename: '<string>',
                  type: '<string>',
                },
              ],
              bcc: [{ email: '<string>', name: '<string>' }],
              body: '<string>|required',
              cc: [{ email: '<string>', name: '<string>' }],
              from: { email_address_id: '<integer>|required', name: '<string>' },
              schedule: '<integer>',
              subject: '<string>|required',
              to: [{ email: '<string>|required', name: '<string>' }],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailReceipts: t.procedure
    .input(
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailSend: t.procedure
    .input(
      v.pipe(
        v.object({
          attachments: v.optional(
            v.pipe(v.array(v.any()), v.description('The attachments of the email.')),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. Follows the same structure as `to`.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. Follows the same structure as `to`.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address ID."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          to: v.pipe(v.array(v.any()), v.description('The recipients of the email.')),
        }),
        v.metadata({
          examples: [
            {
              attachments: [
                {
                  content: 'ZmlsZSBjb250ZW50cw==',
                  content_id: 'text',
                  disposition: 'attachment',
                  filename: 'text.txt',
                  type: 'text/plain',
                },
              ],
              bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
              body: 'Lorem ipsum',
              cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
              from: { email_address_id: 1, name: 'Joanne Doe' },
              subject: 'Test subject',
              to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailTemplates: t.procedure
    .input(
      v.pipe(
        v.object({
          template_id_master: v.pipe(
            v.number(),
            v.description('The ID of the master template you want to base on.'),
          ),
          template_name: v.pipe(
            v.string(),
            v.description('The intended name for the new template.'),
          ),
        }),
        v.metadata({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailTemplatesImagesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('Uploads your selected image file.'))),
        url: v.optional(
          v.pipe(v.string(), v.description('Uploads the image from the supplied URL.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.number(),
        body: v.pipe(v.string(), v.description('Your template body.')),
        template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailTemplatesTemplateId: t.procedure
    .input(v.object({ template_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
