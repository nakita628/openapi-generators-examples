import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ blogId: type('string') }))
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
    type({
      blogId: type('string'),
      'after?': type('string'),
      'before?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ blogId: type('string'), revisionId: type('string') }))
  .output(BlogVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
