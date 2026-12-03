import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExtendedTagSchema,
  HideTagFlagSchema,
  IsCustomGalaxySchema,
  IsExportableSchema,
  IsGalaxySchema,
  IsInheritedSchema,
  OrganisationIdSchema,
  TagColourSchema,
  TagIdSchema,
  TagListSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueSchema,
  TagSchema,
  UserIdSchema,
} from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Get tags',
    successDescription: 'Tag list response',
  })
  .output(v.partial(v.object({ Tag: TagListSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsViewTagId = os
  .route({
    method: 'GET',
    path: '/tags/view/{tagId}',
    tags: ['Tags'],
    summary: 'Get tag by ID',
    successDescription: 'Tag response',
  })
  .input(v.object({ tagId: TagIdSchema }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsAdd = os
  .route({
    method: 'POST',
    path: '/tags/add',
    tags: ['Tags'],
    summary: 'Add tag',
    successDescription: 'Tag response',
  })
  .input(TagNoIdSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsDeleteTagId = os
  .route({
    method: 'POST',
    path: '/tags/delete/{tagId}',
    tags: ['Tags'],
    summary: 'Delete tag',
    successDescription: 'Delete tag response',
  })
  .input(v.object({ tagId: TagIdSchema }))
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsEditTagId = os
  .route({
    method: 'POST',
    path: '/tags/edit/{tagId}',
    tags: ['Tags'],
    summary: 'Edit tag',
    successDescription: 'Tag response',
  })
  .input(
    v.object({
      tagId: TagIdSchema,
      name: v.optional(TagNameSchema),
      colour: v.optional(TagColourSchema),
      exportable: v.optional(IsExportableSchema),
      org_id: v.optional(OrganisationIdSchema),
      user_id: v.optional(UserIdSchema),
      hide_tag: v.optional(HideTagFlagSchema),
      numerical_value: v.optional(TagNumericalValueSchema),
      is_galaxy: v.optional(IsGalaxySchema),
      is_custom_galaxy: v.optional(IsCustomGalaxySchema),
      inherited: v.optional(IsInheritedSchema),
    }),
  )
  .output(v.partial(v.object({ Tag: TagSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsSearchTagSearchTerm = os
  .route({
    method: 'GET',
    path: '/tags/search/{tagSearchTerm}',
    tags: ['Tags'],
    summary: 'Search tag',
    successDescription: 'Search tag response',
  })
  .input(v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }))
  .output(v.array(ExtendedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
