import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAnythingId: oc
    .route({
      method: 'GET',
      path: '/anything/{id}',
      summary: '[get] Summary',
      description: '[get] Description',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
  postAnythingId: oc
    .route({
      method: 'POST',
      path: '/anything/{id}',
      summary: '[post] Summary',
      description: '[post] Description',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    ),
  getAnythingIdAction: oc
    .route({
      method: 'GET',
      path: '/anything/{id}/{action}',
      summary: '[get] Summary',
      description: '[get] Description',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.picklist(['lists', 'statistics']),
      }),
    ),
  getAnythingIdActionId: oc
    .route({
      method: 'GET',
      path: '/anything/{id}/{action}/{id}',
      summary: '[get] Summary',
      description: '[get] Description',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.picklist(['lists', 'statistics']),
      }),
    ),
  getAnythingIdOverride: oc
    .route({ method: 'GET', path: '/anything/{id}/override' })
    .input(v.object({ id: v.string() })),
}
