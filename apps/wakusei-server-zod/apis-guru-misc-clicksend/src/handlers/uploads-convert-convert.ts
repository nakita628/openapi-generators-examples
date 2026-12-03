import { os } from '@orpc/server'
import * as z from 'zod'

export const postUploadsConvertConvert = os
  .route({
    method: 'POST',
    path: '/uploads?convert={convert}',
    tags: ['Uploads'],
    summary: 'Upload a file',
  })
  .input(
    z.union([
      z
        .object({
          content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          convert: z
            .string()
            .meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        })
        .meta({
          examples: [
            {
              content:
                'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
            },
          ],
        }),
      z.object({
        convert: z.string().meta({ description: 'Conversion type: `fax`, `mms`, `csv` or `post`' }),
        file: z.string().meta({ description: 'Your file.' }),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
