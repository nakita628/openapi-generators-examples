import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageCommentEntitySchema } from '../components'

export const getMessageComments = os
  .route({
    method: 'GET',
    path: '/message_comments',
    tags: ['message_comments'],
    summary: 'List Message Comments',
    description: 'List Message Comments',
    successDescription: 'A list of MessageComments objects.',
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
      message_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(MessageCommentEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageComments = os
  .route({
    method: 'POST',
    path: '/message_comments',
    tags: ['message_comments'],
    summary: 'Create Message Comment',
    description: 'Create Message Comment',
    successStatus: 201,
    successDescription: 'The MessageComments object.',
  })
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessageCommentsId = os
  .route({
    method: 'GET',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Show Message Comment',
    description: 'Show Message Comment',
    successDescription: 'The MessageComments object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessageCommentsId = os
  .route({
    method: 'DELETE',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Delete Message Comment',
    description: 'Delete Message Comment',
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

export const patchMessageCommentsId = os
  .route({
    method: 'PATCH',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Update Message Comment',
    description: 'Update Message Comment',
    successDescription: 'The MessageComments object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
