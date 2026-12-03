import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageEntitySchema } from '../components'

export const getMessages = os
  .route({
    method: 'GET',
    path: '/messages',
    tags: ['messages'],
    summary: 'List Messages',
    description: 'List Messages',
    successDescription: 'A list of Messages objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      project_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(MessageEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['messages'],
    summary: 'Create Message',
    description: 'Create Message',
    successStatus: 201,
    successDescription: 'The Messages object.',
  })
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesId = os
  .route({
    method: 'GET',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Show Message',
    description: 'Show Message',
    successDescription: 'The Messages object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesId = os
  .route({
    method: 'DELETE',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Delete Message',
    description: 'Delete Message',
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

export const patchMessagesId = os
  .route({
    method: 'PATCH',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Update Message',
    description: 'Update Message',
    successDescription: 'The Messages object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
