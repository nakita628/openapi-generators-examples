import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTagsJson = os
  .route({
    method: 'GET',
    path: '/tags.json',
    tags: ['Tags'],
    summary: 'Get a list of tags',
    successDescription: 'notifications',
  })
  .output(
    v.partial(
      v.object({
        tags: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              text: v.string(),
              name: v.string(),
              count: v.pipe(v.number(), v.integer()),
              pm_count: v.pipe(v.number(), v.integer()),
              target_tag: v.nullable(v.string()),
            }),
          ),
        ),
        extras: v.partial(v.object({ categories: v.array(v.any()) })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
