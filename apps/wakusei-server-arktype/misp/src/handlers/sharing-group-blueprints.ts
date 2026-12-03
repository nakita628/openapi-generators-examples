import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FullSharingGroupBlueprintSchema,
  OrganisationIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

export const postSharingGroupBlueprintsAdd = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/add',
    tags: ['Sharing Group Blueprints'],
    summary: 'Add a sharing group blueprint',
    successDescription: 'Sharing group blueprint response',
  })
  .input(SharingGroupBlueprintAddSchema)
  .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId = os
  .route({
    method: 'DELETE',
    path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Delete a sharing group blueprint',
    successDescription: 'Response when sharing group blueprint was deleted successfully',
  })
  .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupBlueprintsDetachSharingGroupBlueprintId = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/detach/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Detach the sharing group from a sharing group blueprint',
    successDescription: 'Response when sharing group was detached from a blueprint successfully',
  })
  .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupBlueprintsEditSharingGroupBlueprintId = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/edit/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Edit a sharing group blueprint',
    successDescription: 'Sharing group blueprint response',
  })
  .input(
    type({
      sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema),
      'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema,
    }),
  )
  .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintId = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Execute a sharing group blueprint, regenerating the sharing group',
    successDescription: 'Response when sharing group blueprint was executed successfully',
  })
  .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupBlueprintsIndex = os
  .route({
    method: 'GET',
    path: '/sharing_group_blueprints/index',
    tags: ['Sharing Group Blueprints'],
    summary: 'View the list of sharing group blueprints',
    successDescription: 'Sharing group blueprint index response',
  })
  .output(type(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupBlueprintsViewSharingGroupBlueprintId = os
  .route({
    method: 'GET',
    path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'View a sharing group blueprint',
    successDescription: 'Sharing group blueprint response',
  })
  .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(type({ 'SharingGroupBlueprint?': FullSharingGroupBlueprintSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId = os
  .route({
    method: 'GET',
    path: '/sharing_group_blueprints/viewOrgs/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: "View a sharing group blueprint's organisation filter result",
    description:
      'View the list of organisations that would become part of the sharing group, on execution of the blueprint. This allows you to check the results of the currently set filters in a blueprint.',
    successDescription: 'Sharing group blueprint viewOrgs response',
  })
  .input(type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type(
      type({
        'Organisation?': type({
          'id?': OrganisationIdSchema,
          'uuid?': UUIDSchema,
          'name?': 'string',
          'sector?': 'string',
          'type?': 'string',
          'nationality?': 'string',
        }),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
