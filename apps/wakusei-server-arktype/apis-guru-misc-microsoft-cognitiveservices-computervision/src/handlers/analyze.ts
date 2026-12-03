import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImageAnalysisSchema } from '../components'

export const postAnalyze = os
  .route({
    method: 'POST',
    path: '/analyze',
    description:
      'This operation extracts a rich set of visual features based on the image content.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL. Within your request, there is an optional parameter to allow you to choose which features to return. By default, image categories are returned in the response.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    successDescription:
      'The response include the extracted features in JSON format. Here is the definitions for enumeration types:\r\n ClipartType\r\n Non - clipart = 0, ambiguous = 1, normal - clipart = 2, good - clipart = 3. LineDrawingTypeNon - LineDrawing = 0, LineDrawing = 1.',
  })
  .input(
    type({
      'visualFeatures?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ImageType' | 'Faces' | 'Adult' | 'Categories' | 'Color' | 'Tags' | 'Description' | 'Objects' | 'Brands'",
          ).array(),
        ),
      ),
      'details?': type('unknown').pipe(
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
  .output(ImageAnalysisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
