import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'userId?': type('string.uuid'),
      'includeExternalContent?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'presetViews?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CollectionTypeSchema).array(),
      ),
      'includeHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ 'userId?': type('string.uuid') }))
  .output(type(SpecialViewOptionDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
