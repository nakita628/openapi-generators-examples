import { os } from '@orpc/server'
import * as v from 'valibot'
import { OcrResultSchema } from '../components'

export const postOcr = os
  .route({
    method: 'POST',
    path: '/ocr',
    description:
      'Optical Character Recognition (OCR) detects text in an image and extracts the recognized characters into a machine-usable character stream.\r\nUpon success, the OCR results will be returned.\r\nUpon failure, the error code together with an error message will be returned. The error code can be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, NotSupportedLanguage, or InternalServerError.',
    successDescription:
      'The OCR results in the hierarchy of region/line/word. The results include text, bounding box for regions, lines and words. The angle, in radians, of the detected text with respect to the closest horizontal or vertical direction. After rotating the input image clockwise by this angle, the recognized text lines become horizontal or vertical. In combination with the orientation property it can be used to overlay recognition results correctly on the original image, by rotating either the original image or recognition results by a suitable angle around the center of the original image. If the angle cannot be confidently detected, this property is not present. If the image contains text at different angles, only part of the text will be recognized correctly.',
  })
  .input(
    v.object({
      detectOrientation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      language: v.optional(
        v.optional(
          v.picklist([
            'unk',
            'zh-Hans',
            'zh-Hant',
            'cs',
            'da',
            'nl',
            'en',
            'fi',
            'fr',
            'de',
            'el',
            'hu',
            'it',
            'ja',
            'ko',
            'nb',
            'pl',
            'pt',
            'ru',
            'es',
            'sv',
            'tr',
            'ar',
            'ro',
            'sr-Cyrl',
            'sr-Latn',
            'sk',
          ]),
          'unk',
        ),
      ),
      url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
    }),
  )
  .output(OcrResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
