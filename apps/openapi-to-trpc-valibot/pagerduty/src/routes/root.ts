import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postEntityTypeIdChangeTags: t.procedure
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
                    v.description(
                      'The id of the tag. Should be used when type is "tag_reference".',
                    ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityTypeIdTags: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
