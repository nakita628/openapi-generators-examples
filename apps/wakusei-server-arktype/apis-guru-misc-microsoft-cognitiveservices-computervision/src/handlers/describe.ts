import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImageDescriptionSchema } from '../components'

export const postDescribe = os
  .route({
    method: 'POST',
    path: '/describe',
    description:
      'This operation generates a description of an image in human readable language with complete sentences. The description is based on a collection of content tags, which are also returned by the operation. More than one description can be generated for each image. Descriptions are ordered by their confidence score. Descriptions may include results from celebrity and landmark domain models, if applicable.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    successDescription: 'Image description object.',
  })
  .input(
    type({
      'maxCandidates?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'language?': type("'en' | 'es' | 'ja' | 'pt' | 'zh'"),
      'descriptionExclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Celebrities' | 'Landmarks'").array(),
        ),
      ),
      url: type('string').describe('Publicly reachable URL of an image.'),
    }),
  )
  .output(ImageDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
