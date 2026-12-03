import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const emailRouter = t.router({
  putEmailAddressVerifyEmailAddressIdSend: t.procedure
    .input(z.object({ email_address_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailAddressVerifyEmailAddressIdVerifyActivationToken: t.procedure
    .input(z.object({ email_address_id: z.number(), activation_token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailAddresses: t.procedure
    .input(
      z
        .object({
          Body: z
            .string()
            .meta({ description: '{\n    "email_address" : "test222@user.com"\n}' })
            .exactOptional(),
          email_address: z.string().meta({ description: 'Your email.' }),
        })
        .meta({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailAddressesEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailAddressesEmailAddressId: t.procedure
    .input(z.object({ email_address_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailHistoryExportFilenameFilename: t.procedure
    .input(z.object({ filename: z.string() }))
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
    .input(z.object({ category_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates: t.procedure
    .input(z.object({ category_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailMasterTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailPrice: t.procedure
    .input(
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({
              description: 'The attachments of the email. See sample request for more details.',
            }),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. See sample request for more details.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. See sample request for more details.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address id." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email.' }),
          to: z
            .array(z.any())
            .meta({
              description: 'The recipients of the email. See sample request for more details.',
            }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailReceipts: t.procedure
    .input(
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailSend: t.procedure
    .input(
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({ description: 'The attachments of the email.' })
            .exactOptional(),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address ID." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          to: z.array(z.any()).meta({ description: 'The recipients of the email.' }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailTemplates: t.procedure
    .input(
      z
        .object({
          template_id_master: z
            .number()
            .meta({ description: 'The ID of the master template you want to base on.' }),
          template_name: z
            .string()
            .meta({ description: 'The intended name for the new template.' }),
        })
        .meta({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailTemplatesImagesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        image: z
          .string()
          .meta({ description: 'Uploads your selected image file.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'Uploads the image from the supplied URL.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z.number(),
        body: z.string().meta({ description: 'Your template body.' }),
        template_name: z.string().meta({ description: 'The intended name for the new template.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
