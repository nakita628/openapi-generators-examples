import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionSchema, PermissionSchema, PolicySchema } from '../components'

export const postCollectionsCreate = os
  .route({
    method: 'POST',
    path: '/collections.create',
    tags: ['Collections'],
    summary: 'Create a collection',
    description:
      'Create a new collection with the specified name, description, icon, color, and permission settings. Collections are used to organize documents.',
  })
  .input(
    type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'description?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe(
          'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
        ),
      'data?': type({}).describe(
        'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
      ),
      'permission?': PermissionSchema,
      'icon?': type('string').describe(
        'A string that represents an icon in the outline-icons package or an emoji',
      ),
      'color?': type('string').describe('A hex color code for the collection icon'),
      'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
      'ownerIds?': type('string.uuid[]')
        .and(type('unknown[] <= 5'))
        .describe(
          'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
        ),
    }),
  )
  .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
