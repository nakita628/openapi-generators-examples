import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceIdSchema, SelfLinkSchema, ServerTimestampSchema, TagSchema } from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Retrieve a list of tags',
    description: 'Retrieve a list of tags.\n',
    successDescription: 'A list of tags was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Create a tag',
    description: 'Create a tag.\n',
    successStatus: 201,
    successDescription: 'Tag was created.',
  })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTag = os
  .route({
    method: 'GET',
    path: '/tags/{tag}',
    tags: ['Tags'],
    summary: 'Retrieve a tag',
    description: 'Retrieve a tag.\n',
    successDescription: 'Tag with specified name was retrieved successfully.',
  })
  .input(z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTag = os
  .route({
    method: 'DELETE',
    path: '/tags/{tag}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description: "Delete a tag.\nIt's an asynchronous operation.\n",
    successStatus: 204,
    successDescription: 'Tag was deleted.',
  })
  .input(z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTagsTag = os
  .route({
    method: 'PATCH',
    path: '/tags/{tag}',
    tags: ['Tags'],
    summary: 'Update a tag',
    description: 'Update a tag.\n',
    successDescription: 'Tag was updated.',
  })
  .input(
    z.object({
      tag: z.string().regex(/^[@~\-\.\w\s]+$/),
      _links: z
        .array(z.union([SelfLinkSchema]))
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: "The tag's created time.",
      }).exactOptional(),
      id: ResourceIdSchema.meta({
        description: "The tag's identifier string.",
        readOnly: true,
      }).exactOptional(),
      name: z
        .string()
        .regex(/^[@~\-\.\w\s]+$/)
        .max(255)
        .meta({
          description: 'The tag is unique name, which is case-insensitive.',
          examples: ['New'],
        }),
      updatedTime: ServerTimestampSchema.meta({
        description: "The tag's updated time.",
      }).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsTagCustomers = os
  .route({
    method: 'POST',
    path: '/tags/{tag}/customers',
    tags: ['Tags'],
    summary: 'Tag a list of customers',
    description:
      "Tag a list of customers.\nIf the customer from the list is already tagged it will be ignored.\nIt's an asynchronous operation.\n",
    successStatus: 204,
    successDescription: 'Customers was tagged.',
  })
  .input(
    z.object({
      tag: z.string().regex(/^[@~\-\.\w\s]+$/),
      customerIds: z
        .array(z.string())
        .min(1)
        .max(1000)
        .meta({ description: 'The list of customer IDs.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagCustomers = os
  .route({
    method: 'DELETE',
    path: '/tags/{tag}/customers',
    tags: ['Tags'],
    summary: 'Untag a list of customers',
    description:
      "Untag a list of customers.\nIf the customer from the list is already untagged it will be ignored.\nIt's an asynchronous operation.\n",
    successStatus: 204,
    successDescription: 'Customers was untagged.',
  })
  .input(
    z.object({
      tag: z.string().regex(/^[@~\-\.\w\s]+$/),
      customerIds: z
        .array(z.string())
        .min(1)
        .max(1000)
        .meta({ description: 'The list of customer IDs.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsTagCustomersCustomerId = os
  .route({
    method: 'POST',
    path: '/tags/{tag}/customers/{customerId}',
    tags: ['Tags'],
    summary: 'Tag a customer',
    description: 'Tag a customer.\n',
    successStatus: 204,
    successDescription: 'Customer was tagged.',
  })
  .input(
    z.object({
      tag: z.string().regex(/^[@~\-\.\w\s]+$/),
      customerId: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagCustomersCustomerId = os
  .route({
    method: 'DELETE',
    path: '/tags/{tag}/customers/{customerId}',
    tags: ['Tags'],
    summary: 'Untag a customer',
    description: 'Untag a customer.\n',
    successStatus: 204,
    successDescription: 'Customer was untagged.',
  })
  .input(
    z.object({
      tag: z.string().regex(/^[@~\-\.\w\s]+$/),
      customerId: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
