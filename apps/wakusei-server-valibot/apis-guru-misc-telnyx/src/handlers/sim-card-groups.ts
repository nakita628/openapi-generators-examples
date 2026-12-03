import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[name]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['My Test Group'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(SIMCardGroupSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: SIMCardGroupSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardGroupSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardGroupSchema })))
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      data_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Upper limit on the amount of data the SIM cards, within the group, can use.',
          ),
          v.metadata({ examples: [2048] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A user friendly name for the SIM card group.'),
          v.metadata({ examples: ['My Test Group'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardGroupSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardGroupActionSchema })))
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      private_wireless_gateway_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification of the related Private Wireless Gateway resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SIMCardGroupActionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
