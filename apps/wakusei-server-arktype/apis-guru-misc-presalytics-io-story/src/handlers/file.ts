import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'content_length?': type('number.integer'),
      'file?': type('string'),
      'file_name?': type('string'),
      'mimetype?': type('string'),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
