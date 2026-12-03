import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'partner_item_type?': type("'channel'"),
      'partner_item_id?': type('string'),
      'box_item_id?': type('string'),
      'box_item_type?': type("'folder'"),
      'is_manually_created?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      integration_mapping_id: type('string'),
      'box_item?': IntegrationMappingBoxItemSlackSchema,
      'options?': IntegrationMappingSlackOptionsSchema,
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
  .input(type({ integration_mapping_id: type('string') }))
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
    type({
      'partner_item_type?': type("'channel' | 'team'"),
      'partner_item_id?': type('string'),
      'box_item_id?': type('string'),
      'box_item_type?': type("'folder'"),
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
    type({
      integration_mapping_id: type('string'),
      'box_item?': type(FolderReferenceSchema).and(
        type('unknown').describe(
          'The Box folder, to which the object from the partner app domain is mapped.',
        ),
      ),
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
  .input(type({ integration_mapping_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
