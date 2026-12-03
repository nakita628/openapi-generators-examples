import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CampaignWrappedSchema,
  LanguageWrappedSchema,
  MediaItemSchema,
  MediaItemWrappedSchema,
  MediaTypeHolderWrappedSchema,
  MetaSchema,
  SourceWrappedSchema,
  SyndicateMarshallerWrappedSchema,
  TagLanguageMarshallerWrappedSchema,
  TagMarshallerWrappedSchema,
  TagTypeMarshallerWrappedSchema,
  YoutubeMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesCampaignsJson: t.procedure
    .input(
      z.object({
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(CampaignWrappedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesCampaignsIdJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CampaignWrappedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesCampaignsIdMediaJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(MediaItemWrappedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesCampaignsIdSyndicateFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        displayMethod: z.string().exactOptional(),
        format: z.string(),
      }),
    )
    .output(SyndicateMarshallerWrappedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLanguagesJson: t.procedure
    .input(
      z.object({
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(LanguageWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLanguagesIdJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(LanguageWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaJson: t.procedure
    .input(
      z.object({
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        mediaTypes: z.string().exactOptional(),
        name: z.string().exactOptional(),
        collectionId: z.int32().exactOptional(),
        nameContains: z.string().exactOptional(),
        descriptionContains: z.string().exactOptional(),
        sourceUrl: z.string().exactOptional(),
        sourceUrlContains: z.string().exactOptional(),
        customThumbnailUrl: z.string().exactOptional(),
        customThumbnailUrlContains: z.string().exactOptional(),
        dateContentAuthored: z.iso.date().exactOptional(),
        dateContentUpdated: z.iso.date().exactOptional(),
        dateContentPublished: z.iso.date().exactOptional(),
        dateContentReviewed: z.iso.date().exactOptional(),
        dateSyndicationCaptured: z.iso.date().exactOptional(),
        dateSyndicationUpdated: z.iso.date().exactOptional(),
        contentAuthoredSinceDate: z.iso.date().exactOptional(),
        contentAuthoredBeforeDate: z.iso.date().exactOptional(),
        contentAuthoredInRange: z.string().exactOptional(),
        contentUpdatedSinceDate: z.iso.date().exactOptional(),
        contentUpdatedBeforeDate: z.iso.date().exactOptional(),
        contentUpdatedInRange: z.string().exactOptional(),
        contentPublishedSinceDate: z.iso.date().exactOptional(),
        contentPublishedBeforeDate: z.iso.date().exactOptional(),
        contentPublishedInRange: z.string().exactOptional(),
        contentReviewedSinceDate: z.iso.date().exactOptional(),
        contentReviewedBeforeDate: z.iso.date().exactOptional(),
        contentReviewedInRange: z.string().exactOptional(),
        syndicationCapturedSinceDate: z.iso.date().exactOptional(),
        syndicationCapturedBeforeDate: z.iso.date().exactOptional(),
        syndicationCapturedInRange: z.string().exactOptional(),
        syndicationUpdatedSinceDate: z.iso.date().exactOptional(),
        syndicationUpdatedBeforeDate: z.iso.date().exactOptional(),
        syndicationUpdatedInRange: z.string().exactOptional(),
        syndicationVisibleSinceDate: z.iso.date().exactOptional(),
        syndicationVisibleBeforeDate: z.iso.date().exactOptional(),
        syndicationVisibleInRange: z.iso.date().exactOptional(),
        languageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        languageName: z.string().exactOptional(),
        languageIsoCode: z.string().exactOptional(),
        hash: z.string().exactOptional(),
        hashContains: z.string().exactOptional(),
        sourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sourceName: z.string().exactOptional(),
        sourceNameContains: z.string().exactOptional(),
        sourceAcronym: z.string().exactOptional(),
        sourceAcronymContains: z.string().exactOptional(),
        tagIds: z.string().exactOptional(),
        restrictToSet: z.string().exactOptional(),
        createdBy: z.string().exactOptional(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaFeaturedJson: t.procedure
    .input(
      z.object({
        sort: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(z.array(MediaItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaMostPopularMediaFormat: t.procedure
    .input(
      z.object({
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaSearchResultsJson: t.procedure
    .input(
      z.object({
        q: z.string(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdContent: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        calledByBuild: z.boolean().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdEmbedJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        flavor: z.string().exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        iframeName: z.string().exactOptional(),
        excludeJquery: z.boolean().default(false).exactOptional(),
        excludeDiv: z.boolean().default(false).exactOptional(),
        divId: z.string().exactOptional(),
        displayMethod: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdPreviewJpg: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdRelatedMediaFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdSyndicateFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        cssClass: z.string().default('syndicate').exactOptional(),
        stripStyles: z.boolean().default(false).exactOptional(),
        stripScripts: z.boolean().default(false).exactOptional(),
        stripImages: z.boolean().default(false).exactOptional(),
        stripBreaks: z.boolean().default(false).exactOptional(),
        stripClasses: z.boolean().default(false).exactOptional(),
        'font-size': z.int32().exactOptional(),
        imageFloat: z.string().exactOptional(),
        imageMargin: z.string().exactOptional(),
        autoplay: z.boolean().default(true).exactOptional(),
        rel: z.boolean().default(false).exactOptional(),
        format: z.string(),
      }),
    )
    .output(SyndicateMarshallerWrappedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdThumbnailJpg: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaIdYoutubeMetaDataJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        callback: z.string().exactOptional(),
        meta: MetaSchema.exactOptional(),
        results: z.array(YoutubeMetadataSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesMediaTypesFormat: t.procedure
    .input(z.object({ format: z.string() }))
    .output(z.array(MediaTypeHolderWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesSourcesJson: t.procedure
    .input(
      z.object({
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(SourceWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesSourcesIdJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(SourceWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesSourcesIdSyndicateFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        displayMethod: z.string().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsFormat: t.procedure
    .input(
      z.object({
        sort: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        nameContains: z.string().exactOptional(),
        mediaId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        typeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        typeName: z.string().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(TagMarshallerWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsTagLanguagesFormat: t.procedure
    .input(z.object({ format: z.string() }))
    .output(z.array(TagLanguageMarshallerWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsTagTypesFormat: t.procedure
    .input(z.object({ format: z.string() }))
    .output(z.array(TagTypeMarshallerWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsIdFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        format: z.string(),
      }),
    )
    .output(z.array(TagMarshallerWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsIdMediaFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsIdRelatedFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.array(TagMarshallerWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTagsIdSyndicateFormat: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        displayMethod: z.string().exactOptional(),
        format: z.string(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesUserMediaListsIdJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        displayMethod: z.string().exactOptional(),
      }),
    )
    .output(z.array(MediaItemWrappedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
