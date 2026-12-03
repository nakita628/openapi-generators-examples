import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttractionSchema,
  ChangeSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  LicensingInformationSchema,
  SourceSchema,
  VenueSchema,
} from '../components'

const t = initTRPC.create()

export const publishRouter = t.router({
  postPublishV2Attractions: t.procedure.input(AttractionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2AttractionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        changes: z
          .array(ChangeSchema)
          .meta({ description: 'List of changes to apply to the related entity' }),
        relatedEntityId: z
          .string()
          .meta({ description: 'Id of the entity to apply the augmentation data.' }),
        relatedEntityType: z
          .enum(['event', 'attraction', 'venue'])
          .meta({ description: 'The type of the entity to apply the augmentation data.' }),
        score: z
          .float32()
          .meta({
            description:
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The source where the augementation data came from' }),
        versionNumber: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2AttractionsIdVideos: t.procedure
    .input(
      z.object({
        id: z.string(),
        embedUrl: z.string().meta({ description: 'The url of the embeded video' }).exactOptional(),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: z.string().meta({ description: 'The url of the video' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Entitlements: t.procedure.input(EntitlementSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublishV2Events: t.procedure.input(EventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2EventsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        changes: z
          .array(ChangeSchema)
          .meta({ description: 'List of changes to apply to the related entity' }),
        relatedEntityId: z
          .string()
          .meta({ description: 'Id of the entity to apply the augmentation data.' }),
        relatedEntityType: z
          .enum(['event', 'attraction', 'venue'])
          .meta({ description: 'The type of the entity to apply the augmentation data.' }),
        score: z
          .float32()
          .meta({
            description:
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The source where the augementation data came from' }),
        versionNumber: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2EventsIdVideos: t.procedure
    .input(
      z.object({
        id: z.string(),
        embedUrl: z.string().meta({ description: 'The url of the embeded video' }).exactOptional(),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: z.string().meta({ description: 'The url of the video' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Extensions: t.procedure.input(ExtensionDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublishV2Venues: t.procedure.input(VenueSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2VenuesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        changes: z
          .array(ChangeSchema)
          .meta({ description: 'List of changes to apply to the related entity' }),
        relatedEntityId: z
          .string()
          .meta({ description: 'Id of the entity to apply the augmentation data.' }),
        relatedEntityType: z
          .enum(['event', 'attraction', 'venue'])
          .meta({ description: 'The type of the entity to apply the augmentation data.' }),
        score: z
          .float32()
          .meta({
            description:
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The source where the augementation data came from' }),
        versionNumber: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
