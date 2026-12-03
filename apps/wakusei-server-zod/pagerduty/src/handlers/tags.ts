import { os } from '@orpc/server'
import * as z from 'zod'
import { EntityReferenceSchema, PaginationSchema, TagSchema } from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'List tags',
    description:
      "List all of your account's tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n",
    successDescription: 'An array of tags names.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Create a tag',
    description:
      'Create a Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
    successStatus: 201,
    successDescription: 'The tag that was created.',
  })
  .input(z.object({ tag: TagSchema }))
  .output(z.object({ tag: TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsId = os
  .route({
    method: 'GET',
    path: '/tags/{id}',
    tags: ['Tags'],
    summary: 'Get a tag',
    description:
      'Get details about an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
    successDescription: 'The tag requested.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ tag: TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsId = os
  .route({
    method: 'DELETE',
    path: '/tags/{id}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description:
      'Remove an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
    successStatus: 204,
    successDescription: 'The tag was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsIdEntityType = os
  .route({
    method: 'GET',
    path: '/tags/{id}/{entity_type}',
    tags: ['Tags'],
    summary: 'Get connected entities',
    description:
      'Get related Users, Teams or Escalation Policies for the Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
    successDescription: 'An array of connected entities.',
  })
  .input(
    z.object({
      id: z.string(),
      entity_type: z.enum(['users', 'teams', 'escalation_policies']),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({
        users: z.array(EntityReferenceSchema).exactOptional(),
        teams: z.array(EntityReferenceSchema).exactOptional(),
        escalation_policies: z.array(EntityReferenceSchema).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
