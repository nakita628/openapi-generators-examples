import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId = os
  .route({
    method: 'DELETE',
    path: '/sharing_group_blueprints/delete/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Delete a sharing group blueprint',
    successDescription: 'Response when sharing group blueprint was deleted successfully',
  })
  .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroupBlueprint deleted.'] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
        ),
      }),
    ),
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
  .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Sharing group detached.'] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
        ),
      }),
    ),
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
    v.object({
      sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]),
      SharingGroupBlueprint: v.optional(SharingGroupBlueprintEditSchema),
    }),
  )
  .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintId = os
  .route({
    method: 'POST',
    path: '/sharing_group_blueprints/execute/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'Execute a sharing group blueprint, regenerating the sharing group',
    successDescription: 'Response when sharing group blueprint was executed successfully',
  })
  .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        name: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
            ],
          }),
        ),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['/sharing_group_blueprints/<remaining_url_requested>'] }),
        ),
      }),
    ),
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
  .output(v.array(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupBlueprintsViewSharingGroupBlueprintId = os
  .route({
    method: 'GET',
    path: '/sharing_group_blueprints/view/{sharingGroupBlueprintId}',
    tags: ['Sharing Group Blueprints'],
    summary: 'View a sharing group blueprint',
    successDescription: 'Sharing group blueprint response',
  })
  .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ SharingGroupBlueprint: FullSharingGroupBlueprintSchema })))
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
  .input(v.object({ sharingGroupBlueprintId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.array(
      v.partial(
        v.object({
          Organisation: v.partial(
            v.object({
              id: OrganisationIdSchema,
              uuid: UUIDSchema,
              name: v.pipe(v.string(), v.metadata({ examples: ['Axiom'] })),
              sector: v.pipe(v.string(), v.metadata({ examples: ['Esports'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['Commercial'] })),
              nationality: v.pipe(v.string(), v.metadata({ examples: ['South Korea'] })),
            }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
