import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })]))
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
  .input(v.object({ tag: TagSchema }))
  .output(v.object({ tag: TagSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ tag: TagSchema }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          users: v.array(EntityReferenceSchema),
          teams: v.array(EntityReferenceSchema),
          escalation_policies: v.array(EntityReferenceSchema),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
