import { os } from '@orpc/server'
import * as v from 'valibot'
import { StoreAttributeGroupSchema } from '../components'

export const getAttributeGroupListJson = os
  .route({
    method: 'GET',
    path: '/attribute.group.list.json',
    tags: ['attribute'],
    description: 'Get attribute group list',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      lang_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,name')),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
      attribute_set_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.array(StoreAttributeGroupSchema),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
