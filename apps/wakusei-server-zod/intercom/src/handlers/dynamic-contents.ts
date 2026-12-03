import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(50),
        )
        .meta({ examples: [20] })
        .exactOptional(),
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
  .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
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
    z.object({
      id: z.string().meta({ examples: ['123'] }),
      name: z
        .string()
        .max(255)
        .meta({
          description:
            "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
          examples: ['Support phone number'],
        })
        .exactOptional(),
      default_locale: z
        .string()
        .meta({
          description:
            "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
          examples: ['en'],
        })
        .exactOptional(),
      variations: z
        .array(DynamicContentVariationRequestSchema)
        .min(1)
        .meta({
          description:
            "The full set of variations. Existing variations that aren't included are deleted.",
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
