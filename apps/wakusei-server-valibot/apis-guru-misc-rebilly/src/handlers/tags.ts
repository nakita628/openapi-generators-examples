import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(TagSchema))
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
  .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }))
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
  .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }))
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
    v.object({
      tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(v.union([SelfLinkSchema])), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description("The tag's created time.")),
      ),
      id: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description("The tag's identifier string."),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/), v.maxCodePoints(255)),
        v.description('The tag is unique name, which is case-insensitive.'),
        v.metadata({ examples: ['New'] }),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description("The tag's updated time.")),
      ),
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
    v.object({
      tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
      customerIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
        v.description('The list of customer IDs.'),
      ),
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
    v.object({
      tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
      customerIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
        v.description('The list of customer IDs.'),
      ),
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
    v.object({
      tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
      customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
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
    v.object({
      tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
      customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
