import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getCmsBlogSettings202609Settings: oc
    .route({
      method: 'GET',
      path: '/cms/blog-settings/2026-09/settings',
      tags: ['Basic'],
      summary: 'Retrieve all blogs',
      description:
        'Get the list of blogs. Results can be limited and filtered by creation or updated date.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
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
    .output(CollectionResponseWithTotalBlogSchema),
  postCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
      tags: ['Multi-language'],
      summary: 'Add a blog to a multi-language group',
      description: 'Attach a blog to a multi-language group.',
      successStatus: 201,
    })
    .input(AttachToLangPrimaryRequestVNextSchema),
  postCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariation: oc
    .route({
      method: 'POST',
      path: '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
      tags: ['Multi-language'],
      summary: 'Create a language variation from an existing blog',
      description: 'Create a new language variation from an existing blog.',
      successDescription: 'successful operation',
    })
    .input(BlogLanguageCloneRequestVNextSchema)
    .output(BlogSchema),
  postCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
      tags: ['Multi-language'],
      summary: 'Remove a blog from a multi-language group',
      description: 'Detaches a blog from a multi-language group.',
      successStatus: 201,
    })
    .input(DetachFromLangGroupRequestVNextSchema),
  putCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimary: oc
    .route({
      method: 'PUT',
      path: '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
      tags: ['Multi-language'],
      summary: 'Set primary language to match a specific blog',
      description: 'Set a blog as the primary language of a multi-language group.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(SetNewLanguagePrimaryRequestVNextSchema),
  postCmsBlogSettings202609SettingsMultiLanguageUpdateLanguages: oc
    .route({
      method: 'POST',
      path: '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
      tags: ['Multi-language'],
      summary: 'Update blog languages',
      description: 'Explicitly set new languages for each blog in a multi-language group.',
      successStatus: 201,
    })
    .input(UpdateLanguagesRequestVNextSchema),
  getCmsBlogSettings202609SettingsBlogId: oc
    .route({
      method: 'GET',
      path: '/cms/blog-settings/2026-09/settings/{blogId}',
      tags: ['Basic'],
      summary: 'Retrieve a blog',
      description: 'Retrieve a specific blog by its ID.',
      successDescription: 'successful operation',
    })
    .input(z.object({ blogId: z.string().meta({ examples: [null] }) }))
    .output(BlogSchema),
  getCmsBlogSettings202609SettingsBlogIdRevisions: oc
    .route({
      method: 'GET',
      path: '/cms/blog-settings/2026-09/settings/{blogId}/revisions',
      tags: ['Advanced'],
      summary: 'Get all blog revisions',
      description:
        'Get the list of blog revisions. Results can be limited and filtered by creation or updated date.',
      successDescription: 'successful operation',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalBlogVersionSchema),
  getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId: oc
    .route({
      method: 'GET',
      path: '/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
      tags: ['Advanced'],
      summary: 'Get a specific blog revision',
      description: 'Get a specific blog revision.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        blogId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(BlogVersionSchema),
}
