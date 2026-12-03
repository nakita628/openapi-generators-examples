import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAnythingId: oc
    .route({
      method: 'GET',
      path: '/anything/{id}',
      summary: '[get] Summary',
      description: '[get] Description',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.enum(['lists', 'statistics']),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.enum(['lists', 'statistics']),
      }),
    ),
  getAnythingIdOverride: oc
    .route({ method: 'GET', path: '/anything/{id}/override' })
    .input(z.object({ id: z.string() })),
}
