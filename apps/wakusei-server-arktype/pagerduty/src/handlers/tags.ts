import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': type('string'),
    }),
  )
  .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() })))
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
  .input(type({ tag: TagSchema }))
  .output(type({ tag: TagSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ tag: TagSchema }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      entity_type: type("'users' | 'teams' | 'escalation_policies'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({
        'users?': type(EntityReferenceSchema).array(),
        'teams?': type(EntityReferenceSchema).array(),
        'escalation_policies?': type(EntityReferenceSchema).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
