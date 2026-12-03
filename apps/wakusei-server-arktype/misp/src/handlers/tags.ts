import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'Tag?': TagListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsViewTagId = os
  .route({
    method: 'GET',
    path: '/tags/view/{tagId}',
    tags: ['Tags'],
    summary: 'Get tag by ID',
    successDescription: 'Tag response',
  })
  .input(type({ tagId: TagIdSchema }))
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
  .input(type({ tagId: TagIdSchema }))
  .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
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
    type({
      tagId: TagIdSchema,
      'name?': TagNameSchema,
      'colour?': TagColourSchema,
      'exportable?': IsExportableSchema,
      'org_id?': OrganisationIdSchema,
      'user_id?': UserIdSchema,
      'hide_tag?': HideTagFlagSchema,
      'numerical_value?': TagNumericalValueSchema,
      'is_galaxy?': IsGalaxySchema,
      'is_custom_galaxy?': IsCustomGalaxySchema,
      'inherited?': IsInheritedSchema,
    }),
  )
  .output(type({ 'Tag?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsSearchTagSearchTerm = os
  .route({
    method: 'GET',
    path: '/tags/search/{tagSearchTerm}',
    tags: ['Tags'],
    summary: 'Search tag',
    successDescription: 'Search tag response',
  })
  .input(type({ tagSearchTerm: type('string') }))
  .output(type(ExtendedTagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
