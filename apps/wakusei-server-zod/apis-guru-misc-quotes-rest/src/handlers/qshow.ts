import { os } from '@orpc/server'
import * as z from 'zod'

export const getQshow = os
  .route({
    method: 'GET',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Gets a details about a qshow.\n',
    successDescription: '200  response',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      title: z.string(),
      description: z.string().exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      title: z.string().exactOptional(),
      description: z.string().exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      public: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesAdd = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/add',
    tags: ['Qshow'],
    description: 'Add a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(z.object({ id: z.string(), quoteid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesRemove = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/remove',
    tags: ['Qshow'],
    description: 'Remove a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(z.object({ id: z.string(), quoteid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
