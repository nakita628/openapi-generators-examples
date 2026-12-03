import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxCandidates: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      language: v.optional(v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en')),
      descriptionExclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['Celebrities', 'Landmarks'])),
        ),
      ),
      url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
    }),
  )
  .output(ImageDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
