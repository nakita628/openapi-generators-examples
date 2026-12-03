import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQshow = os
  .route({
    method: 'GET',
    path: '/qshow',
    tags: ['Qshow'],
    description: 'Gets a details about a qshow.\n',
    successDescription: '200  response',
  })
  .input(type({ id: type('string') }))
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
    type({
      title: type('string'),
      'description?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'title?': type('string'),
      'description?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesAdd = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/add',
    tags: ['Qshow'],
    description: 'Add a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(type({ id: type('string'), quoteid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQshowQuotesRemove = os
  .route({
    method: 'POST',
    path: '/qshow/quotes/remove',
    tags: ['Qshow'],
    description: 'Remove a quote to a given Qshow.',
    successDescription: '200  response',
  })
  .input(type({ id: type('string'), quoteid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
