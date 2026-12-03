import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'q?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TagSchema).array())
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
  .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) }))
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
  .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) }))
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
    type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'createdTime?': ServerTimestampSchema.describe("The tag's created time."),
      'id?': ResourceIdSchema.describe("The tag's identifier string."),
      name: type('string')
        .and(/^[@~\-\.\w\s]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The tag is unique name, which is case-insensitive.'),
      'updatedTime?': ServerTimestampSchema.describe("The tag's updated time."),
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
    type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerIds: type('string[]')
        .and(type('1 <= unknown[] <= 1000'))
        .describe('The list of customer IDs.'),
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
    type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerIds: type('string[]')
        .and(type('1 <= unknown[] <= 1000'))
        .describe('The list of customer IDs.'),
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
    type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerId: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerId: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
