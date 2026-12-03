import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Path: type('string')
        .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
    type({
      Path: type('string')
        .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      Body: type('string').describe('The bytes to be stored. '),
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
    type({
      Path: type('string')
        .and(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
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
    type({
      'Path?': type('string')
        .and(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
