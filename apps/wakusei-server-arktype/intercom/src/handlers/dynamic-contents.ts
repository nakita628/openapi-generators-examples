import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentListSchema,
  DynamicContentSchema,
  DynamicContentVariationRequestSchema,
} from '../components'

export const getDynamicContents = os
  .route({
    method: 'GET',
    path: '/dynamic_contents',
    tags: ['Dynamic Content'],
    summary: 'List all dynamic content',
    description:
      'You can fetch a list of all dynamic content for a workspace, most recently updated first.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    }),
  )
  .output(DynamicContentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDynamicContents = os
  .route({
    method: 'POST',
    path: '/dynamic_contents',
    tags: ['Dynamic Content'],
    summary: 'Create dynamic content',
    description:
      'You can create dynamic content.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
    successStatus: 201,
    successDescription: 'Dynamic content created',
  })
  .input(DynamicContentCreateRequestSchema)
  .output(DynamicContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDynamicContentsId = os
  .route({
    method: 'GET',
    path: '/dynamic_contents/{id}',
    tags: ['Dynamic Content'],
    summary: 'Retrieve dynamic content',
    description:
      'You can fetch a single dynamic content by its id.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(DynamicContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDynamicContentsId = os
  .route({
    method: 'PUT',
    path: '/dynamic_contents/{id}',
    tags: ['Dynamic Content'],
    summary: 'Update dynamic content',
    description:
      'You can update existing dynamic content. Only the fields you provide are changed.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
    successDescription: 'Dynamic content updated',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
        ),
      'default_locale?': type('string').describe(
        "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
      ),
      'variations?': type(type(DynamicContentVariationRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          "The full set of variations. Existing variations that aren't included are deleted.",
        ),
    }),
  )
  .output(DynamicContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDynamicContentsId = os
  .route({
    method: 'DELETE',
    path: '/dynamic_contents/{id}',
    tags: ['Dynamic Content'],
    summary: 'Delete dynamic content',
    description:
      "You can delete a single dynamic content by its id. Dynamic content that is still used in an article can't be deleted.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n",
    successStatus: 204,
    successDescription: 'Dynamic content deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
