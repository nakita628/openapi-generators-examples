import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  CollectionTypeSchema,
  SpecialViewOptionDtoSchema,
} from '../components'

export const getUserViews = os
  .route({
    method: 'GET',
    path: '/UserViews',
    tags: ['UserView'],
    summary: 'Get user views.',
    successDescription: 'User views returned.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      includeExternalContent: z.stringbool().exactOptional(),
      presetViews: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CollectionTypeSchema),
        )
        .exactOptional(),
      includeHidden: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserViewsGroupingOptions = os
  .route({
    method: 'GET',
    path: '/UserViews/GroupingOptions',
    tags: ['UserView'],
    summary: 'Get user view grouping options.',
    successDescription: 'User view grouping options returned.',
  })
  .input(z.object({ userId: z.uuid().exactOptional() }))
  .output(z.array(SpecialViewOptionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
