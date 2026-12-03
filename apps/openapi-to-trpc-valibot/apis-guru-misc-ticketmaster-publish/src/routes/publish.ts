import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.string(),
        changes: v.pipe(
          v.array(ChangeSchema),
          v.description('List of changes to apply to the related entity'),
        ),
        relatedEntityId: v.pipe(
          v.string(),
          v.description('Id of the entity to apply the augmentation data.'),
        ),
        relatedEntityType: v.pipe(
          v.picklist(['event', 'attraction', 'venue']),
          v.description('The type of the entity to apply the augmentation data.'),
        ),
        score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            ),
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description('The source where the augementation data came from'),
        ),
        versionNumber: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2AttractionsIdVideos: t.procedure
    .input(
      v.object({
        id: v.string(),
        embedUrl: v.optional(v.pipe(v.string(), v.description('The url of the embeded video'))),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: v.pipe(v.string(), v.description('The url of the video')),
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
      v.object({
        id: v.string(),
        changes: v.pipe(
          v.array(ChangeSchema),
          v.description('List of changes to apply to the related entity'),
        ),
        relatedEntityId: v.pipe(
          v.string(),
          v.description('Id of the entity to apply the augmentation data.'),
        ),
        relatedEntityType: v.pipe(
          v.picklist(['event', 'attraction', 'venue']),
          v.description('The type of the entity to apply the augmentation data.'),
        ),
        score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            ),
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description('The source where the augementation data came from'),
        ),
        versionNumber: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2EventsIdVideos: t.procedure
    .input(
      v.object({
        id: v.string(),
        embedUrl: v.optional(v.pipe(v.string(), v.description('The url of the embeded video'))),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: v.pipe(v.string(), v.description('The url of the video')),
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
      v.object({
        id: v.string(),
        changes: v.pipe(
          v.array(ChangeSchema),
          v.description('List of changes to apply to the related entity'),
        ),
        relatedEntityId: v.pipe(
          v.string(),
          v.description('Id of the entity to apply the augmentation data.'),
        ),
        relatedEntityType: v.pipe(
          v.picklist(['event', 'attraction', 'venue']),
          v.description('The type of the entity to apply the augmentation data.'),
        ),
        score: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
            ),
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description('The source where the augementation data came from'),
        ),
        versionNumber: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
