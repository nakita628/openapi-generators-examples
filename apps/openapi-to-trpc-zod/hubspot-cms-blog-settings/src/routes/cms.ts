import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BlogLanguageCloneRequestVNextSchema,
  BlogSchema,
  BlogVersionSchema,
  CollectionResponseWithTotalBlogSchema,
  CollectionResponseWithTotalBlogVersionSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsBlogSettings202609Settings: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalBlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroup: t.procedure
    .input(AttachToLangPrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariation: t.procedure
    .input(BlogLanguageCloneRequestVNextSchema)
    .output(BlogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroup: t.procedure
    .input(DetachFromLangGroupRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimary: t.procedure
    .input(SetNewLanguagePrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsBlogSettings202609SettingsMultiLanguageUpdateLanguages: t.procedure
    .input(UpdateLanguagesRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsBlogSettings202609SettingsBlogId: t.procedure
    .input(z.object({ blogId: z.string().meta({ examples: [null] }) }))
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsBlogSettings202609SettingsBlogIdRevisions: t.procedure
    .input(
      z.object({
        blogId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalBlogVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        blogId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(BlogVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
