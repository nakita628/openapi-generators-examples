import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUploadsConvertConvert = os
  .route({
    method: 'POST',
    path: '/uploads?convert={convert}',
    tags: ['Uploads'],
    summary: 'Upload a file',
  })
  .input(
    type(
      type({
        content: type('string').describe('Your file contents encoded in `base64`.'),
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
      }),
    ).or(
      type({
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        file: type('string').describe('Your file.'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
