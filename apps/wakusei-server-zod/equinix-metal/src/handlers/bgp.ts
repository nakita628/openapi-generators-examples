import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
