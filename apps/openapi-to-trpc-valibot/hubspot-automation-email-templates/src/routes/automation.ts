import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            20,
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            20,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponsePublicFolderForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('An object representing the body content of the email template.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        folderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object representing the identifier of the folder where the email template is stored.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An object representing the name of the email template.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('An object representing the subject line of the email template.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
