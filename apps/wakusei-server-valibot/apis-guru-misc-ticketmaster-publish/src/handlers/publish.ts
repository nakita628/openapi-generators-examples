import { os } from '@orpc/server'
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

export const postPublishV2Attractions = os
  .route({
    method: 'POST',
    path: '/publish/v2/attractions',
    summary: 'Publish an attractions',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(AttractionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublishV2AttractionsId = os
  .route({
    method: 'PATCH',
    path: '/publish/v2/attractions/{id}',
    summary: 'Publish a patch on an attraction',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2AttractionsIdVideos = os
  .route({
    method: 'POST',
    path: '/publish/v2/attractions/{id}/videos',
    summary: 'Publish a video on an attraction',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      embedUrl: v.optional(v.pipe(v.string(), v.description('The url of the embeded video'))),
      licensingInformation: LicensingInformationSchema,
      source: SourceSchema,
      url: v.pipe(v.string(), v.description('The url of the video')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2Entitlements = os
  .route({
    method: 'POST',
    path: '/publish/v2/entitlements',
    summary: 'Publish entitlements on an entity',
    description: 'Since 2.0.0',
    successDescription: 'successful operation',
  })
  .input(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2Events = os
  .route({
    method: 'POST',
    path: '/publish/v2/events',
    summary: 'Publish an event',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublishV2EventsId = os
  .route({
    method: 'PATCH',
    path: '/publish/v2/events/{id}',
    summary: 'Publish a patch on an event',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2EventsIdVideos = os
  .route({
    method: 'POST',
    path: '/publish/v2/events/{id}/videos',
    summary: 'Publish a video on an event',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      embedUrl: v.optional(v.pipe(v.string(), v.description('The url of the embeded video'))),
      licensingInformation: LicensingInformationSchema,
      source: SourceSchema,
      url: v.pipe(v.string(), v.description('The url of the video')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2Extensions = os
  .route({
    method: 'POST',
    path: '/publish/v2/extensions',
    summary: 'Publish extension on an entity',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(ExtensionDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublishV2Venues = os
  .route({
    method: 'POST',
    path: '/publish/v2/venues',
    summary: 'Publish a venue',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
  .input(VenueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublishV2VenuesId = os
  .route({
    method: 'PATCH',
    path: '/publish/v2/venues/{id}',
    summary: 'Publish a patch on a venue',
    description: 'Since 1.0.0',
    successDescription: 'successful operation',
  })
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
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
