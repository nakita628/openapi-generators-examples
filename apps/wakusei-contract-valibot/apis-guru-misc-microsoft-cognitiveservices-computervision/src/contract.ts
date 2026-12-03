import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AreaOfInterestResultSchema,
  DetectResultSchema,
  DomainModelResultsSchema,
  ImageAnalysisSchema,
  ImageDescriptionSchema,
  ImageUrlSchema,
  ListModelsResultSchema,
  OcrResultSchema,
  TagResultSchema,
} from './components'

export const contract = {
  postAnalyze: oc
    .route({
      method: 'POST',
      path: '/analyze',
      description:
        'This operation extracts a rich set of visual features based on the image content.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL. Within your request, there is an optional parameter to allow you to choose which features to return. By default, image categories are returned in the response.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      successDescription:
        'The response include the extracted features in JSON format. Here is the definitions for enumeration types:\r\n ClipartType\r\n Non - clipart = 0, ambiguous = 1, normal - clipart = 2, good - clipart = 3. LineDrawingTypeNon - LineDrawing = 0, LineDrawing = 1.',
    })
    .input(
      v.object({
        visualFeatures: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ImageType',
                'Faces',
                'Adult',
                'Categories',
                'Color',
                'Tags',
                'Description',
                'Objects',
                'Brands',
              ]),
            ),
          ),
        ),
        details: v.optional(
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
    .output(ImageAnalysisSchema),
  postAreaOfInterest: oc
    .route({
      method: 'POST',
      path: '/areaOfInterest',
      description:
        'This operation returns a bounding box around the most important area of the image.\r\nA successful response will be returned in JSON. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
      successDescription: 'The response includes the extracted area of interest in JSON format.',
    })
    .input(ImageUrlSchema)
    .output(AreaOfInterestResultSchema),
  postDescribe: oc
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
    .output(ImageDescriptionSchema),
  postDetect: oc
    .route({
      method: 'POST',
      path: '/detect',
      description:
        'Performs object detection on the specified image.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      successDescription: 'The response include the detected objects in JSON format.',
    })
    .input(ImageUrlSchema)
    .output(DetectResultSchema),
  postGenerateThumbnail: oc
    .route({
      method: 'POST',
      path: '/generateThumbnail',
      description:
        'This operation generates a thumbnail image with the user-specified width and height. By default, the service analyzes the image, identifies the region of interest (ROI), and generates smart cropping coordinates based on the ROI. Smart cropping helps when you specify an aspect ratio that differs from that of the input image.\r\nA successful response contains the thumbnail image binary. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, InvalidThumbnailSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
      successDescription: 'The generated thumbnail in binary format.',
    })
    .input(
      v.object({
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1024),
        ),
        smartCropping: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    ),
  getModels: oc
    .route({
      method: 'GET',
      path: '/models',
      description:
        'This operation returns the list of domain-specific models that are supported by the Computer Vision API. Currently, the API supports following domain-specific models: celebrity recognizer, landmark recognizer.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      successDescription: 'List of available domain models.',
    })
    .output(ListModelsResultSchema),
  postModelsModelAnalyze: oc
    .route({
      method: 'POST',
      path: '/models/{model}/analyze',
      description:
        'This operation recognizes content within an image by applying a domain-specific model. The list of domain-specific models that are supported by the Computer Vision API can be retrieved using the /models GET request. Currently, the API provides following domain-specific models: celebrities, landmarks.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON.\r\nIf the request failed, the response will contain an error code and a message to help understand what went wrong.',
      successDescription: 'Analysis result based on the domain model.',
    })
    .input(
      v.object({
        model: v.string(),
        language: v.optional(v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en')),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(DomainModelResultsSchema),
  postOcr: oc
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
    .output(OcrResultSchema),
  postTag: oc
    .route({
      method: 'POST',
      path: '/tag',
      description:
        'This operation generates a list of words, or tags, that are relevant to the content of the supplied image. The Computer Vision API can return tags based on objects, living beings, scenery or actions found in images. Unlike categories, tags are not organized according to a hierarchical classification system, but correspond to image content. Tags may contain hints to avoid ambiguity or provide context, for example the tag "ascomycete" may be accompanied by the hint "fungus".\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      successDescription: 'Image tags object.',
    })
    .input(
      v.object({
        language: v.optional(v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en')),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(TagResultSchema),
}
