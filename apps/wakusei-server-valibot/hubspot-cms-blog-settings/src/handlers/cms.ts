import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getCmsBlogSettings202609Settings = os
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
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseWithTotalBlogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroup = os
  .route({
    method: 'POST',
    path: '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    tags: ['Multi-language'],
    summary: 'Add a blog to a multi-language group',
    description: 'Attach a blog to a multi-language group.',
    successStatus: 201,
  })
  .input(AttachToLangPrimaryRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariation = os
  .route({
    method: 'POST',
    path: '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    tags: ['Multi-language'],
    summary: 'Create a language variation from an existing blog',
    description: 'Create a new language variation from an existing blog.',
    successDescription: 'successful operation',
  })
  .input(BlogLanguageCloneRequestVNextSchema)
  .output(BlogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroup = os
  .route({
    method: 'POST',
    path: '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    tags: ['Multi-language'],
    summary: 'Remove a blog from a multi-language group',
    description: 'Detaches a blog from a multi-language group.',
    successStatus: 201,
  })
  .input(DetachFromLangGroupRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimary = os
  .route({
    method: 'PUT',
    path: '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    tags: ['Multi-language'],
    summary: 'Set primary language to match a specific blog',
    description: 'Set a blog as the primary language of a multi-language group.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(SetNewLanguagePrimaryRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogSettings202609SettingsMultiLanguageUpdateLanguages = os
  .route({
    method: 'POST',
    path: '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    tags: ['Multi-language'],
    summary: 'Update blog languages',
    description: 'Explicitly set new languages for each blog in a multi-language group.',
    successStatus: 201,
  })
  .input(UpdateLanguagesRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogSettings202609SettingsBlogId = os
  .route({
    method: 'GET',
    path: '/cms/blog-settings/2026-09/settings/{blogId}',
    tags: ['Basic'],
    summary: 'Retrieve a blog',
    description: 'Retrieve a specific blog by its ID.',
    successDescription: 'successful operation',
  })
  .input(v.object({ blogId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(BlogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogSettings202609SettingsBlogIdRevisions = os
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
    v.object({
      blogId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      before: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseWithTotalBlogVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId = os
  .route({
    method: 'GET',
    path: '/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
    tags: ['Advanced'],
    summary: 'Get a specific blog revision',
    description: 'Get a specific blog revision.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      blogId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(BlogVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
