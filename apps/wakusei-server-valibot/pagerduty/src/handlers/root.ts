import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
      id: v.string(),
      add: v.optional(
        v.pipe(
          v.array(
            v.object({
              type: v.picklist(['tag', 'tag_reference']),
              label: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(191)),
                  v.description('The label of the tag. Should be used when type is "tag".'),
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The id of the tag. Should be used when type is "tag_reference".'),
                  v.metadata({ readOnly: true }),
                ),
              ),
            }),
          ),
          v.description(
            'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
          ),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.array(
            v.object({
              type: v.literal('tag_reference'),
              id: v.pipe(
                v.string(),
                v.description('The id of the tag'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.description('Array of tag references to remove from the entity.'),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
      id: v.string(),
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
  .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
