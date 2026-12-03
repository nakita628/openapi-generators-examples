import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationMetaSchema, SIMCardGroupActionSchema } from '../components'

export const getSimCardGroupActions = os
  .route({
    method: 'GET',
    path: '/sim_card_group_actions',
    tags: ['SIM Card Group Actions'],
    summary: 'List SIM card group actions',
    description:
      'This API allows listing a paginated collection a SIM card group actions. It allows to explore a collection of existing asynchronous operation using specific filters.',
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
      'filter[sim_card_group_id]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
        ),
      ),
      'filter[status]': v.optional(
        v.pipe(
          v.picklist(['in-progress', 'completed', 'failed']),
          v.metadata({ examples: ['in-progress'] }),
        ),
      ),
      'filter[type]': v.optional(
        v.pipe(
          v.picklist(['set_private_wireless_gateway', 'remove_private_wireless_gateway']),
          v.metadata({ examples: ['set_private_wireless_gateway'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(SIMCardGroupActionSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardGroupActionsId = os
  .route({
    method: 'GET',
    path: '/sim_card_group_actions/{id}',
    tags: ['SIM Card Group Actions'],
    summary: 'Get SIM card group action details',
    description:
      'This API allows fetching detailed information about a SIM card group action resource to make follow-ups in an existing asynchronous operation.',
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
