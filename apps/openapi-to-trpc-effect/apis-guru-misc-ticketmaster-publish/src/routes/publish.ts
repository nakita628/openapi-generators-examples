import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  postPublishV2Attractions: t.procedure
    .input(Schema.toStandardSchemaV1(AttractionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublishV2AttractionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          changes: Schema.Array(ChangeSchema).annotate({
            description: 'List of changes to apply to the related entity',
          }),
          relatedEntityId: Schema.String.annotate({
            description: 'Id of the entity to apply the augmentation data.',
          }),
          relatedEntityType: Schema.Literals(['event', 'attraction', 'venue']).annotate({
            description: 'The type of the entity to apply the augmentation data.',
          }),
          score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            }),
          ),
          source: Schema.String.annotate({
            description: 'The source where the augementation data came from',
          }),
          versionNumber: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2AttractionsIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embedUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The url of the embeded video' }),
          ),
          licensingInformation: LicensingInformationSchema,
          source: SourceSchema,
          url: Schema.String.annotate({ description: 'The url of the video' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Entitlements: t.procedure
    .input(Schema.toStandardSchemaV1(EntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Events: t.procedure.input(Schema.toStandardSchemaV1(EventSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2EventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          changes: Schema.Array(ChangeSchema).annotate({
            description: 'List of changes to apply to the related entity',
          }),
          relatedEntityId: Schema.String.annotate({
            description: 'Id of the entity to apply the augmentation data.',
          }),
          relatedEntityType: Schema.Literals(['event', 'attraction', 'venue']).annotate({
            description: 'The type of the entity to apply the augmentation data.',
          }),
          score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            }),
          ),
          source: Schema.String.annotate({
            description: 'The source where the augementation data came from',
          }),
          versionNumber: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2EventsIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          embedUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The url of the embeded video' }),
          ),
          licensingInformation: LicensingInformationSchema,
          source: SourceSchema,
          url: Schema.String.annotate({ description: 'The url of the video' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Extensions: t.procedure
    .input(Schema.toStandardSchemaV1(ExtensionDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Venues: t.procedure.input(Schema.toStandardSchemaV1(VenueSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2VenuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          changes: Schema.Array(ChangeSchema).annotate({
            description: 'List of changes to apply to the related entity',
          }),
          relatedEntityId: Schema.String.annotate({
            description: 'Id of the entity to apply the augmentation data.',
          }),
          relatedEntityType: Schema.Literals(['event', 'attraction', 'venue']).annotate({
            description: 'The type of the entity to apply the augmentation data.',
          }),
          score: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            }),
          ),
          source: Schema.String.annotate({
            description: 'The source where the augementation data came from',
          }),
          versionNumber: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
