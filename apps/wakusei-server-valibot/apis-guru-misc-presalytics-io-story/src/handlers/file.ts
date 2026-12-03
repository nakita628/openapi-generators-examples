import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      content_length: v.optional(v.pipe(v.number(), v.integer())),
      file: v.optional(v.string()),
      file_name: v.optional(v.string()),
      mimetype: v.optional(v.string()),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
