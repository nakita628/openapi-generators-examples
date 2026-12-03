import { os } from '@orpc/server'
import { type } from 'arktype'
import { BgpSessionSchema } from '../components'

export const getBgpSessionsId = os
  .route({
    method: 'GET',
    path: '/bgp/sessions/{id}',
    tags: ['BGP'],
    summary: 'Retrieve a BGP session',
    description: 'Returns a BGP session',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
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
  .output(BgpSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBgpSessionsId = os
  .route({
    method: 'PUT',
    path: '/bgp/sessions/{id}',
    tags: ['BGP'],
    summary: 'Update the BGP session',
    description:
      'Updates the BGP session by either enabling or disabling the default route functionality.',
    successDescription: 'ok',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBgpSessionsId = os
  .route({
    method: 'DELETE',
    path: '/bgp/sessions/{id}',
    tags: ['BGP'],
    summary: 'Delete the BGP session',
    description: 'Deletes the BGP session.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
