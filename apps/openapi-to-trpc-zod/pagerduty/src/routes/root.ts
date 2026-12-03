import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postEntityTypeIdChangeTags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityTypeIdTags: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        entity_type: z.enum(['users', 'teams', 'escalation_policies']),
        id: z.string(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
