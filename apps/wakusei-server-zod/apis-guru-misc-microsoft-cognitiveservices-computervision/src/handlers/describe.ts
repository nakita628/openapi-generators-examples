import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxCandidates: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
      descriptionExclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Celebrities', 'Landmarks'])),
          ),
        )
        .exactOptional(),
      url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
    }),
  )
  .output(ImageDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
