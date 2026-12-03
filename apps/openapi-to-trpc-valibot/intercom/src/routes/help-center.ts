import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        help_center_id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(HelpCenterRedirectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      v.object({
        help_center_id: v.string(),
        from_url: v.pipe(
          v.string(),
          v.description(
            "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
          ),
          v.metadata({ examples: ['http://help-center.test/lovelyhelpcenter/old-page'] }),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
        target_type: v.pipe(
          v.picklist(['article', 'collection']),
          v.description('The type of the redirect target.'),
          v.metadata({ examples: ['article'] }),
        ),
        target_id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the target article or collection. The target must be a member of the help center.',
          ),
          v.metadata({ examples: ['11'] }),
        ),
      }),
    )
    .output(HelpCenterRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(v.object({ help_center_id: v.string(), id: v.string() }))
    .output(HelpCenterRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(v.object({ help_center_id: v.string(), id: v.string() }))
    .output(DeletedHelpCenterRedirectObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollections: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(250)),
          help_center_id: v.pipe(v.number(), v.integer()),
        }),
      ),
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
    .input(v.object({ collection_id: v.pipe(v.number(), v.integer()) }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHelpCenterCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
            ),
            v.metadata({ examples: ['collection 51'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['English description'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
            ),
            v.metadata({ examples: ['book-bookmark'] }),
          ),
        ),
        translated_content: v.optional(v.nullable(GroupTranslatedContentSchema)),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
            ),
            v.metadata({ examples: ['6871118'] }),
          ),
        ),
        help_center_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
            ),
            v.metadata({ examples: [123] }),
          ),
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.pipe(v.number(), v.integer()) }))
    .output(DeletedCollectionObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterId: t.procedure
    .input(v.object({ help_center_id: v.pipe(v.number(), v.integer()) }))
    .output(HelpCenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCenters: t.procedure.output(HelpCenterListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
