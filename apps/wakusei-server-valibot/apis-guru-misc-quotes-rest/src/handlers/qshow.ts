import { os } from '@orpc/server'
import * as v from 'valibot'

export const getQshow = os
  .route({
    method: 'GET',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Gets a details about a qshow.\n',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQshow = os
  .route({
    method: 'PUT',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Create and add a new qshow to your private collection.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      title: v.string(),
      description: v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQshow = os
  .route({
    method: 'DELETE',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Delete a qshow.\n',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchQshow = os
  .route({
    method: 'PATCH',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Update an existing qshow.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      id: v.string(),
      title: v.optional(v.string()),
      description: v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQshowList = os
  .route({
    method: 'GET',
    path: '/qshow/list',
    tags: ['Qshow'],
    description: 'Get the list of Qshows in They Said So platform.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      start: v.optional(
        v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      public: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQshowQuotes = os
  .route({
    method: 'GET',
    path: '/qshow/quotes',
    tags: ['Qshow'],
    description: 'Get the quotes in a given Qshow.',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesAdd = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/add',
    tags: ['Qshow'],
    description: 'Add a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string(), quoteid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesRemove = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/remove',
    tags: ['Qshow'],
    description: 'Remove a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string(), quoteid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
