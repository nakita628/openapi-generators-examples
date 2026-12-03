import { os } from '@orpc/server'
import * as v from 'valibot'
import { BounceSchema } from '../components'

export const getBounces = os
  .route({
    method: 'GET',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce records.',
    successDescription: 'list of bounce records',
  })
  .input(
    v.object({
      campaign_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of items to return per page'),
          ),
          v.pipe(v.literal('all'), v.description('Return all results without pagination')),
        ]),
      ),
      source: v.optional(v.string()),
      order_by: v.optional(v.picklist(['email', 'campaign_name', 'source', 'created_at'])),
      order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            results: v.array(BounceSchema),
            query: v.string(),
            total: v.pipe(v.number(), v.integer()),
            per_page: v.pipe(v.number(), v.integer()),
            page: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBounces = os
  .route({
    method: 'DELETE',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles deletion of bounce records.',
  })
  .input(
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      id: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBouncesId = os
  .route({
    method: 'GET',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce record by id',
    successDescription: 'bounce object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: BounceSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBouncesId = os
  .route({
    method: 'DELETE',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
