import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileEntitySchema } from '../components'

export const getFoldersPath = os
  .route({
    method: 'GET',
    path: '/folders/{path}',
    tags: ['folders'],
    summary: 'List Folders by path',
    description: 'List Folders by path',
    successDescription: 'A list of Folders objects.',
  })
  .input(
    type({
      path: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': type('string'),
      'preview_size?': type('string'),
      'search?': type('string'),
      'search_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_priority_color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(FileEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersPath = os
  .route({
    method: 'POST',
    path: '/folders/{path}',
    tags: ['folders'],
    summary: 'Create folder',
    description: 'Create folder',
    successStatus: 201,
    successDescription: 'The Folders object.',
  })
  .input(type({ path: type('string') }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
