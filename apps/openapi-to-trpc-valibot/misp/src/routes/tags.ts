import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ExtendedTagSchema,
  HideTagFlagSchema,
  IsCustomGalaxySchema,
  IsExportableSchema,
  IsGalaxySchema,
  IsInheritedSchema,
  OrganisationIdSchema,
  TagColourSchema,
  TagIdSchema,
  TagListSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueSchema,
  TagSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(v.partial(v.object({ Tag: TagListSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsViewTagId: t.procedure
    .input(v.object({ tagId: TagIdSchema }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsAdd: t.procedure
    .input(TagNoIdSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsDeleteTagId: t.procedure
    .input(v.object({ tagId: TagIdSchema }))
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Tag deleted.'] })),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://misppriv.circl.lu/tags/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsEditTagId: t.procedure
    .input(
      v.object({
        tagId: TagIdSchema,
        name: v.optional(TagNameSchema),
        colour: v.optional(TagColourSchema),
        exportable: v.optional(IsExportableSchema),
        org_id: v.optional(OrganisationIdSchema),
        user_id: v.optional(UserIdSchema),
        hide_tag: v.optional(HideTagFlagSchema),
        numerical_value: v.optional(TagNumericalValueSchema),
        is_galaxy: v.optional(IsGalaxySchema),
        is_custom_galaxy: v.optional(IsCustomGalaxySchema),
        inherited: v.optional(IsInheritedSchema),
      }),
    )
    .output(v.partial(v.object({ Tag: TagSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsSearchTagSearchTerm: t.procedure
    .input(v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }))
    .output(v.array(ExtendedTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
