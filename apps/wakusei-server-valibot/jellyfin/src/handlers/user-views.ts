import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      includeExternalContent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      presetViews: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CollectionTypeSchema),
        ),
      ),
      includeHidden: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(SpecialViewOptionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
