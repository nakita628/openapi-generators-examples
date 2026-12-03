import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          help_center_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HelpCenterRedirectListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterHelpCentersHelpCenterIdRedirects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          help_center_id: Schema.String,
          from_url: Schema.String.annotate({
            description:
              "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
            jsonSchemaExamples: ['http://help-center.test/lovelyhelpcenter/old-page'],
          }),
          locale: Schema.String.annotate({
            description:
              'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
            jsonSchemaExamples: ['en'],
          }),
          target_type: Schema.Literals(['article', 'collection']).annotate({
            description: 'The type of the redirect target.',
            jsonSchemaExamples: ['article'],
          }),
          target_id: Schema.String.annotate({
            description:
              'The unique identifier of the target article or collection. The target must be a member of the help center.',
            jsonSchemaExamples: ['11'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HelpCenterRedirectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HelpCenterRedirectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ help_center_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedHelpCenterRedirectObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
          ),
          help_center_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHelpCenterCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHelpCenterCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
              jsonSchemaExamples: ['collection 51'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
              jsonSchemaExamples: ['English description'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
              jsonSchemaExamples: ['book-bookmark'],
            }),
          ),
          translated_content: Schema.optionalKey(Schema.NullOr(GroupTranslatedContentSchema)),
          parent_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
              jsonSchemaExamples: ['6871118'],
            }),
          ),
          help_center_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
              jsonSchemaExamples: [123],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHelpCenterCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedCollectionObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCentersHelpCenterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ help_center_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HelpCenterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHelpCenterHelpCenters: t.procedure
    .output(Schema.toStandardSchemaV1(HelpCenterListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
