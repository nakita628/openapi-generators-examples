import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionListSchema,
  CollectionSchema,
  CreateCollectionRequestSchema,
  DeletedCollectionObjectSchema,
  DeletedHelpCenterRedirectObjectSchema,
  GroupTranslatedContentSchema,
  HelpCenterListSchema,
  HelpCenterRedirectListSchema,
  HelpCenterRedirectSchema,
  HelpCenterSchema,
} from '../components'

const t = initTRPC.create()

export const helpCenterRouter = t.router({
  getHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      z.object({
        help_center_id: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(HelpCenterRedirectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      z.object({
        help_center_id: z.string(),
        from_url: z
          .string()
          .meta({
            description:
              "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
            examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
          }),
        locale: z
          .string()
          .meta({
            description:
              'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
            examples: ['en'],
          }),
        target_type: z
          .enum(['article', 'collection'])
          .meta({ description: 'The type of the redirect target.', examples: ['article'] }),
        target_id: z
          .string()
          .meta({
            description:
              'The unique identifier of the target article or collection. The target must be a member of the help center.',
            examples: ['11'],
          }),
      }),
    )
    .output(HelpCenterRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(z.object({ help_center_id: z.string(), id: z.string() }))
    .output(HelpCenterRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(z.object({ help_center_id: z.string(), id: z.string() }))
    .output(DeletedHelpCenterRedirectObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollections: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().max(250).exactOptional(),
        help_center_id: z.int().exactOptional(),
      }),
    )
    .output(CollectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterCollections: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollectionsCollectionId: t.procedure
    .input(z.object({ collection_id: z.int() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHelpCenterCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z.int(),
        name: z
          .string()
          .meta({
            description:
              "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
            examples: ['collection 51'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
            examples: ['English description'],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
            examples: ['book-bookmark'],
          })
          .exactOptional(),
        translated_content: GroupTranslatedContentSchema.nullable().exactOptional(),
        parent_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
            examples: ['6871118'],
          })
          .exactOptional(),
        help_center_id: z
          .int()
          .nullable()
          .meta({
            description:
              "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
            examples: [123],
          })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterCollectionsCollectionId: t.procedure
    .input(z.object({ collection_id: z.int() }))
    .output(DeletedCollectionObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterId: t.procedure
    .input(z.object({ help_center_id: z.int() }))
    .output(HelpCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCenters: t.procedure.output(HelpCenterListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
