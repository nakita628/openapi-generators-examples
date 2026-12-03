import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId = os
  .route({
    method: 'DELETE',
    path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Delete a sharing group blueprint',
    successDescription: 'Response when sharing group blueprint was deleted successfully',
  })
  .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['SharingGroupBlueprint deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['SharingGroupBlueprint deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
        .exactOptional(),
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
  .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Sharing group detached.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Sharing group detached.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
        .exactOptional(),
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
    z.object({
      sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]),
      SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional(),
    }),
  )
  .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintId = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Execute a sharing group blueprint, regenerating the sharing group',
    successDescription: 'Response when sharing group blueprint was executed successfully',
  })
  .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          examples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        })
        .exactOptional(),
      message: z
        .string()
        .meta({
          examples: [
            'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
          ],
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] })
        .exactOptional(),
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
  .output(
    z.array(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupBlueprintsViewSharingGroupBlueprintId = os
  .route({
    method: 'GET',
    path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'View a sharing group blueprint',
    successDescription: 'Sharing group blueprint response',
  })
  .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(z.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema.exactOptional() }))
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
  .input(z.object({ sharingGroupBlueprintId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.array(
      z.object({
        Organisation: z
          .object({
            id: OrganisationIdSchema.exactOptional(),
            uuid: UUIDSchema.exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Axiom'] })
              .exactOptional(),
            sector: z
              .string()
              .meta({ examples: ['Esports'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['Commercial'] })
              .exactOptional(),
            nationality: z
              .string()
              .meta({ examples: ['South Korea'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
