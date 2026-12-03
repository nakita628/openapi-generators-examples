import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, TagSchema } from '../components'

export const postEntityTypeIdChangeTags = os
  .route({
    method: 'POST',
    path: '/{entity_type}/{id}/change_tags',
    tags: ['Tags'],
    summary: 'Assign tags',
    description:
      'Assign existing or new tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
    successDescription: 'The tags were added and/or removed.',
  })
  .input(
    z.object({
      entity_type: z.enum(['users', 'teams', 'escalation_policies']),
      id: z.string(),
      add: z
        .array(
          z.object({
            type: z.enum(['tag', 'tag_reference']),
            label: z
              .string()
              .max(191)
              .meta({ description: 'The label of the tag. Should be used when type is "tag".' })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The id of the tag. Should be used when type is "tag_reference".',
                readOnly: true,
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
        })
        .exactOptional(),
      remove: z
        .array(
          z.object({
            type: z.literal('tag_reference'),
            id: z.string().meta({ description: 'The id of the tag', readOnly: true }),
          }),
        )
        .meta({ description: 'Array of tag references to remove from the entity.' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntityTypeIdTags = os
  .route({
    method: 'GET',
    path: '/{entity_type}/{id}/tags',
    tags: ['Tags'],
    summary: 'Get tags for entities',
    description:
      'Get related tags for Users, Teams or Escalation Policies.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
    successDescription: 'An array of tags.',
  })
  .input(
    z.object({
      entity_type: z.enum(['users', 'teams', 'escalation_policies']),
      id: z.string(),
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
  .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
