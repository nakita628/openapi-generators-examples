import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeleteObjectResponseSchema,
  GetObjectResponseSchema,
  ListItemsResponseSchema,
  PutObjectResponseSchema,
} from '../components'

export const getPath = os
  .route({
    method: 'GET',
    path: '/{Path}',
    description:
      'Downloads the object at the specified path. If the object’s upload availability is set to <code>streaming</code>, AWS Elemental MediaStore downloads the object even if it’s still uploading the object.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Path: v.pipe(
        v.string(),
        v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
        v.minCodePoints(1),
        v.maxCodePoints(900),
      ),
    }),
  )
  .output(GetObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPath = os
  .route({
    method: 'PUT',
    path: '/{Path}',
    description:
      'Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Path: v.pipe(
        v.string(),
        v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
        v.minCodePoints(1),
        v.maxCodePoints(900),
      ),
      Body: v.pipe(v.string(), v.description('The bytes to be stored. ')),
    }),
  )
  .output(PutObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePath = os
  .route({
    method: 'DELETE',
    path: '/{Path}',
    description: 'Deletes an object at the specified path.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Path: v.pipe(
        v.string(),
        v.regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
        v.minCodePoints(1),
        v.maxCodePoints(900),
      ),
    }),
  )
  .output(DeleteObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description:
      'Provides a list of metadata entries about folders and objects in the specified folder.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Path: v.optional(
        v.pipe(
          v.string(),
          v.regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/),
          v.minCodePoints(0),
          v.maxCodePoints(900),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
