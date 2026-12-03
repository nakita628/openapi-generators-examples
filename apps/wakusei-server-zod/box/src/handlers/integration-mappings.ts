import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
} from '../components'

export const getIntegrationMappingsSlack = os
  .route({
    method: 'GET',
    path: '/integration_mappings/slack',
    tags: ['Integration mappings'],
    summary: 'List Slack integration mappings',
    description:
      "Lists [Slack integration mappings](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack) in a users' enterprise.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.",
    successDescription: 'Returns a collection of integration mappings.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      partner_item_type: z.literal('channel').exactOptional(),
      partner_item_id: z.string().exactOptional(),
      box_item_id: z.string().exactOptional(),
      box_item_type: z.literal('folder').exactOptional(),
      is_manually_created: z.stringbool().exactOptional(),
    }),
  )
  .output(IntegrationMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrationMappingsSlack = os
  .route({
    method: 'POST',
    path: '/integration_mappings/slack',
    tags: ['Integration mappings'],
    summary: 'Create Slack integration mapping',
    description:
      'Creates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack)\nby mapping a Slack channel to a Box item.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successStatus: 201,
    successDescription: 'Returns the created integration mapping.',
  })
  .input(IntegrationMappingSlackCreateRequestSchema)
  .output(IntegrationMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntegrationMappingsSlackIntegrationMappingId = os
  .route({
    method: 'PUT',
    path: '/integration_mappings/slack/{integration_mapping_id}',
    tags: ['Integration mappings'],
    summary: 'Update Slack integration mapping',
    description:
      'Updates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\nSupports updating the Box folder ID and options.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successDescription: 'Returns the updated integration mapping object.',
  })
  .input(
    z.object({
      integration_mapping_id: z.string(),
      box_item: IntegrationMappingBoxItemSlackSchema.exactOptional(),
      options: IntegrationMappingSlackOptionsSchema.exactOptional(),
    }),
  )
  .output(IntegrationMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationMappingsSlackIntegrationMappingId = os
  .route({
    method: 'DELETE',
    path: '/integration_mappings/slack/{integration_mapping_id}',
    tags: ['Integration mappings'],
    summary: 'Delete Slack integration mapping',
    description:
      'Deletes a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\n\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successStatus: 204,
    successDescription: 'Empty body in response.',
  })
  .input(z.object({ integration_mapping_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationMappingsTeams = os
  .route({
    method: 'GET',
    path: '/integration_mappings/teams',
    tags: ['Integration mappings'],
    summary: 'List Teams integration mappings',
    description:
      "Lists [Teams integration mappings](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams) in a users' enterprise.\nYou need Admin or Co-Admin role to\nuse this endpoint.",
    successDescription: 'Returns a collection of integration mappings.',
  })
  .input(
    z.object({
      partner_item_type: z.enum(['channel', 'team']).exactOptional(),
      partner_item_id: z.string().exactOptional(),
      box_item_id: z.string().exactOptional(),
      box_item_type: z.literal('folder').exactOptional(),
    }),
  )
  .output(IntegrationMappingsTeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrationMappingsTeams = os
  .route({
    method: 'POST',
    path: '/integration_mappings/teams',
    tags: ['Integration mappings'],
    summary: 'Create Teams integration mapping',
    description:
      'Creates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams)\nby mapping a Teams channel to a Box item.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successStatus: 201,
    successDescription: 'Returns the created integration mapping.',
  })
  .input(IntegrationMappingTeamsCreateRequestSchema)
  .output(IntegrationMappingTeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntegrationMappingsTeamsIntegrationMappingId = os
  .route({
    method: 'PUT',
    path: '/integration_mappings/teams/{integration_mapping_id}',
    tags: ['Integration mappings'],
    summary: 'Update Teams integration mapping',
    description:
      'Updates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nSupports updating the Box folder ID and options.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successDescription: 'Returns the updated integration mapping object.',
  })
  .input(
    z.object({
      integration_mapping_id: z.string(),
      box_item: z
        .intersection(
          FolderReferenceSchema,
          z
            .any()
            .meta({
              description:
                'The Box folder, to which the object from the partner app domain is mapped.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(IntegrationMappingTeamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationMappingsTeamsIntegrationMappingId = os
  .route({
    method: 'DELETE',
    path: '/integration_mappings/teams/{integration_mapping_id}',
    tags: ['Integration mappings'],
    summary: 'Delete Teams integration mapping',
    description:
      'Deletes a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nYou need Admin or Co-Admin role to\nuse this endpoint.',
    successStatus: 204,
    successDescription: 'Empty body in response.',
  })
  .input(z.object({ integration_mapping_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
