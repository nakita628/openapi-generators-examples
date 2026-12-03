import { os } from '@orpc/server'
import * as z from 'zod'
import { ClickwrapEntitySchema } from '../components'

export const getClickwraps = os
  .route({
    method: 'GET',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'List Clickwraps',
    description: 'List Clickwraps',
    successDescription: 'A list of Clickwraps objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ClickwrapEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClickwraps = os
  .route({
    method: 'POST',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'Create Clickwrap',
    description: 'Create Clickwrap',
    successStatus: 201,
    successDescription: 'The Clickwraps object.',
  })
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClickwrapsId = os
  .route({
    method: 'GET',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Show Clickwrap',
    description: 'Show Clickwrap',
    successDescription: 'The Clickwraps object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClickwrapsId = os
  .route({
    method: 'DELETE',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Delete Clickwrap',
    description: 'Delete Clickwrap',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClickwrapsId = os
  .route({
    method: 'PATCH',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Update Clickwrap',
    description: 'Update Clickwrap',
    successDescription: 'The Clickwraps object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
