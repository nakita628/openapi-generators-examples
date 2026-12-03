import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      entity_type: type("'users' | 'teams' | 'escalation_policies'"),
      id: type('string'),
      'add?': type(
        type({
          type: "'tag' | 'tag_reference'",
          'label?': type('string')
            .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
            .describe('The label of the tag. Should be used when type is "tag".'),
          'id?': type('string').describe(
            'The id of the tag. Should be used when type is "tag_reference".',
          ),
        }),
      )
        .array()
        .describe(
          'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
        ),
      'remove?': type(
        type({ type: "'tag_reference'", id: type('string').describe('The id of the tag') }),
      )
        .array()
        .describe('Array of tag references to remove from the entity.'),
    }),
  )
  .output(type({}))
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
    type({
      entity_type: type("'users' | 'teams' | 'escalation_policies'"),
      id: type('string'),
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
  .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
