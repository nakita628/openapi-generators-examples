import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getTags: t.procedure.output(z.object({ Tag: TagListSchema.exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsViewTagId: t.procedure
    .input(z.object({ tagId: TagIdSchema }))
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
    .input(z.object({ tagId: TagIdSchema }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Tag deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu/tags/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsEditTagId: t.procedure
    .input(
      z.object({
        tagId: TagIdSchema,
        name: TagNameSchema.exactOptional(),
        colour: TagColourSchema.exactOptional(),
        exportable: IsExportableSchema.exactOptional(),
        org_id: OrganisationIdSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        hide_tag: HideTagFlagSchema.exactOptional(),
        numerical_value: TagNumericalValueSchema.exactOptional(),
        is_galaxy: IsGalaxySchema.exactOptional(),
        is_custom_galaxy: IsCustomGalaxySchema.exactOptional(),
        inherited: IsInheritedSchema.exactOptional(),
      }),
    )
    .output(z.object({ Tag: TagSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsSearchTagSearchTerm: t.procedure
    .input(z.object({ tagSearchTerm: z.string().meta({ examples: ['%tlp%'] }) }))
    .output(z.array(ExtendedTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
