import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      path: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      filter: v.optional(v.string()),
      preview_size: v.optional(v.string()),
      search: v.optional(v.string()),
      search_all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      with_previews: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      with_priority_color: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(FileEntitySchema))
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
  .input(v.object({ path: v.string() }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
