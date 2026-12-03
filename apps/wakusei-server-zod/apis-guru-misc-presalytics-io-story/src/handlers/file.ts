import { os } from '@orpc/server'
import * as z from 'zod'
import { StorySchema } from '../components'

export const postFile = os
  .route({
    method: 'POST',
    path: '/file',
    tags: ['Story'],
    summary: 'Story: Upload a File',
    description: 'Upload new story to presalytics api via an Open Office Xml file',
    successDescription: 'Success responses with story object',
  })
  .input(z.object({ include_outline: z.stringbool().exactOptional() }))
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileJson = os
  .route({
    method: 'POST',
    path: '/file/json',
    tags: ['Story'],
    summary: 'Story: Upload a File (base64)',
    description: 'Upload new story to presalytics api via an Open Office Xml file',
    successDescription: 'Success responses with story object',
  })
  .input(
    z.object({
      include_outline: z.stringbool().exactOptional(),
      content_length: z.int().exactOptional(),
      file: z.string().exactOptional(),
      file_name: z.string().exactOptional(),
      mimetype: z.string().exactOptional(),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
