import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLookup = os
  .route({ method: 'POST', path: '/lookup', tags: ['lookup'] })
  .input(
    type({
      type: type('string'),
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'json?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLookupCnam = os
  .route({ method: 'POST', path: '/lookup/cnam', tags: ['lookup'] })
  .input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLookupFormat = os
  .route({ method: 'POST', path: '/lookup/format', tags: ['lookup'] })
  .input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLookupHlr = os
  .route({ method: 'POST', path: '/lookup/hlr', tags: ['lookup'] })
  .input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLookupMnp = os
  .route({ method: 'POST', path: '/lookup/mnp', tags: ['lookup'] })
  .input(
    type({
      number: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'json?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
