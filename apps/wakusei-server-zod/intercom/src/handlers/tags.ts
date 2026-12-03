import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateOrUpdateTagRequestSchema,
  TagBasicSchema,
  TagCompanyRequestSchema,
  TagCreateResponseSchema,
  TagListSchema,
  TagMultipleUsersRequestSchema,
  UntagCompanyRequestSchema,
} from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'List all tags',
    description:
      'You can fetch a list of all tags for a given workspace.\n\nPassing `id` returns that one tag object instead of a list. Passing `taggable_type` returns a list of the tags applied to a single contact or company.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      taggable_type: z.enum(['user', 'company']).exactOptional(),
      taggable_id: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      email: z.string().exactOptional(),
      company_id: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.union([TagListSchema, TagBasicSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Create or update a tag, Tag or untag companies, Tag contacts',
    description:
      'You can use this endpoint to perform the following operations:\n\n  **1. Create a new tag:** You can create a new tag by passing in the tag name as specified in "Create or Update Tag Request Payload" described below.\n\n  **2. Update an existing tag:** You can update an existing tag by passing the id of the tag as specified in "Create or Update Tag Request Payload" described below.\n\n  **3. Tag Companies:** You can tag single company or a list of companies. You can tag a company by passing in the tag name and the company details as specified in "Tag Company Request Payload" described below. Also, if the tag doesn\'t exist then a new one will be created automatically.\n\n  **4. Untag Companies:** You can untag a single company or a list of companies. You can untag a company by passing in the tag id and the company details as specified in "Untag Company Request Payload" described below.\n\n  **5. Tag Multiple Users:** You can tag a list of users. You can tag the users by passing in the tag name and the user details as specified in "Tag Users Request Payload" described below.\n\nEach operation will return a tag object.\n\nContacts and companies listed in `users` or `companies` that do not exist are skipped: they are left out of the `users` and `companies` arrays in the response and the request still succeeds. With `ids_to_add` it depends on `taggable_type`: a contact id that does not exist returns a 404, while a company id that does not exist is skipped. With `ids_to_add`, the `users` and `companies` arrays in the response are always empty, and a 404 still leaves the tag created or renamed.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Action successful',
  })
  .input(
    z.union([
      CreateOrUpdateTagRequestSchema,
      TagCompanyRequestSchema,
      UntagCompanyRequestSchema,
      TagMultipleUsersRequestSchema,
    ]),
  )
  .output(TagCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagId = os
  .route({
    method: 'GET',
    path: '/tags/{tag_id}',
    tags: ['Tags'],
    summary: 'Find a specific tag',
    description:
      'You can fetch the details of tags that are on the workspace by their id.\nThis will return a tag object.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
    successDescription: 'Tag found',
  })
  .input(z.object({ tag_id: z.string() }))
  .output(TagBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/tags/{tag_id}',
    tags: ['Tags'],
    summary: 'Delete tag',
    description:
      'You can delete the details of tags that are on the workspace by passing in the id.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(z.object({ tag_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
