import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupCreateSchema,
  SIMCardGroupSchema,
} from '../components'

export const getSimCardGroups = os
  .route({
    method: 'GET',
    path: '/sim_card_groups',
    tags: ['SIM Card Groups'],
    summary: 'Get all SIM card groups',
    description: 'Get all SIM card groups belonging to the user that match the given filters.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name]': z
        .uuid()
        .meta({ examples: ['My Test Group'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SIMCardGroupSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardGroups = os
  .route({
    method: 'POST',
    path: '/sim_card_groups',
    tags: ['SIM Card Groups'],
    summary: 'Create a SIM card group',
    description: 'Creates a new SIM card group object',
    successDescription: 'Successful Response',
  })
  .input(SIMCardGroupCreateSchema)
  .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardGroupsId = os
  .route({
    method: 'GET',
    path: '/sim_card_groups/{id}',
    tags: ['SIM Card Groups'],
    summary: 'Get SIM card group',
    description: 'Returns the details regarding a specific SIM card group',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSimCardGroupsId = os
  .route({
    method: 'DELETE',
    path: '/sim_card_groups/{id}',
    tags: ['SIM Card Groups'],
    summary: 'Delete a SIM card group',
    description: 'Permanently deletes a SIM card group',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSimCardGroupsId = os
  .route({
    method: 'PATCH',
    path: '/sim_card_groups/{id}',
    tags: ['SIM Card Groups'],
    summary: 'Update a SIM card group',
    description: 'Updates a SIM card group',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      data_limit: z
        .int()
        .meta({
          description:
            'Upper limit on the amount of data the SIM cards, within the group, can use.',
          examples: [2048],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'A user friendly name for the SIM card group.',
          examples: ['My Test Group'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardGroupsIdActionsRemovePrivateWirelessGateway = os
  .route({
    method: 'POST',
    path: '/sim_card_groups/{id}/actions/remove_private_wireless_gateway',
    tags: ['SIM Card Groups'],
    summary: 'Request Private Wireless Gateway removal from SIM card group',
    description:
      "This action will asynchronously remove an existing Private Wireless Gateway definition from a SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic handled by Telnyx's default mobile network configuration.",
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardGroupsIdActionsSetPrivateWirelessGateway = os
  .route({
    method: 'POST',
    path: '/sim_card_groups/{id}/actions/set_private_wireless_gateway',
    tags: ['SIM Card Groups'],
    summary: 'Request Private Wireless Gateway assignment for SIM card group',
    description:
      "This action will asynchronously assign a provisioned Private Wireless Gateway to the SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic controlled by the associated Private Wireless Gateway. This operation will also imply that new SIM cards assigned to a group will inherit its network definitions. If it's moved to a different group that doesn't have a Private Wireless Gateway, it'll use Telnyx's default mobile network configuration.",
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      private_wireless_gateway_id: z
        .uuid()
        .meta({
          description: 'The identification of the related Private Wireless Gateway resource.',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
    }),
  )
  .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
