import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ Tag: TagListSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsViewTagId = os
  .route({
    method: 'GET',
    path: '/tags/view/{tagId}',
    tags: ['Tags'],
    summary: 'Get tag by ID',
    successDescription: 'Tag response',
  })
  .input(z.object({ tagId: TagIdSchema }))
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
  .input(z.object({ tagId: TagIdSchema }))
  .output(
    z.object({
      name: z
        .string()
        .meta({ examples: ['Tag deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Tag deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['https://misppriv.circl.lu/tags/delete/1'] })
        .exactOptional(),
    }),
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
    z.object({
      tagId: TagIdSchema,
      name: TagNameSchema.exactOptional(),
      colour: TagColourSchema.exactOptional(),
      exportable: IsExportableSchema.exactOptional(),
      org_id: OrganisationIdSchema.exactOptional(),
      user_id: UserIdSchema.exactOptional(),
      hide_tag: HideTagFlagSchema.exactOptional(),
      numerical_value: TagNumericalValueSchema.exactOptional(),
      is_galaxy: IsGalaxySchema.exactOptional(),
      is_custom_galaxy: IsCustomGalaxySchema.exactOptional(),
      inherited: IsInheritedSchema.exactOptional(),
    }),
  )
  .output(z.object({ Tag: TagSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsSearchTagSearchTerm = os
  .route({
    method: 'GET',
    path: '/tags/search/{tagSearchTerm}',
    tags: ['Tags'],
    summary: 'Search tag',
    successDescription: 'Search tag response',
  })
  .input(z.object({ tagSearchTerm: z.string().meta({ examples: ['%tlp%'] }) }))
  .output(z.array(ExtendedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
