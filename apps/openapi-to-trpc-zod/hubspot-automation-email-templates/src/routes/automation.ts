import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicFolderForwardPagingSchema,
  CollectionResponsePublicTemplateForwardPagingSchema,
  PublicTemplateInputSchema,
  PublicTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationEmailTemplates202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(20)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicTemplateForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationEmailTemplates202609: t.procedure
    .input(PublicTemplateInputSchema)
    .output(PublicTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationEmailTemplates202609Folders: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(20)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicFolderForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      z.object({
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      z.object({
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        body: z
          .string()
          .meta({
            description: 'An object representing the body content of the email template.',
            examples: [null],
          })
          .exactOptional(),
        folderId: z
          .string()
          .meta({
            description:
              'An object representing the identifier of the folder where the email template is stored.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An object representing the name of the email template.',
            examples: [null],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description: 'An object representing the subject line of the email template.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
