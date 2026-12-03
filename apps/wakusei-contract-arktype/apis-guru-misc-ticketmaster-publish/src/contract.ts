import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AttractionSchema,
  ChangeSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  LicensingInformationSchema,
  SourceSchema,
  VenueSchema,
} from './components'

export const contract = {
  postPublishV2Attractions: oc
    .route({
      method: 'POST',
      path: '/publish/v2/attractions',
      summary: 'Publish an attractions',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(AttractionSchema),
  patchPublishV2AttractionsId: oc
    .route({
      method: 'PATCH',
      path: '/publish/v2/attractions/{id}',
      summary: 'Publish a patch on an attraction',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type('string'),
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    ),
  postPublishV2AttractionsIdVideos: oc
    .route({
      method: 'POST',
      path: '/publish/v2/attractions/{id}/videos',
      summary: 'Publish a video on an attraction',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type('string'),
        'embedUrl?': type('string').describe('The url of the embeded video'),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: type('string').describe('The url of the video'),
      }),
    ),
  postPublishV2Entitlements: oc
    .route({
      method: 'POST',
      path: '/publish/v2/entitlements',
      summary: 'Publish entitlements on an entity',
      description: 'Since 2.0.0',
      successDescription: 'successful operation',
    })
    .input(EntitlementSchema),
  postPublishV2Events: oc
    .route({
      method: 'POST',
      path: '/publish/v2/events',
      summary: 'Publish an event',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(EventSchema),
  patchPublishV2EventsId: oc
    .route({
      method: 'PATCH',
      path: '/publish/v2/events/{id}',
      summary: 'Publish a patch on an event',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type('string'),
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    ),
  postPublishV2EventsIdVideos: oc
    .route({
      method: 'POST',
      path: '/publish/v2/events/{id}/videos',
      summary: 'Publish a video on an event',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type('string'),
        'embedUrl?': type('string').describe('The url of the embeded video'),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: type('string').describe('The url of the video'),
      }),
    ),
  postPublishV2Extensions: oc
    .route({
      method: 'POST',
      path: '/publish/v2/extensions',
      summary: 'Publish extension on an entity',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(ExtensionDataSchema),
  postPublishV2Venues: oc
    .route({
      method: 'POST',
      path: '/publish/v2/venues',
      summary: 'Publish a venue',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(VenueSchema),
  patchPublishV2VenuesId: oc
    .route({
      method: 'PATCH',
      path: '/publish/v2/venues/{id}',
      summary: 'Publish a patch on a venue',
      description: 'Since 1.0.0',
      successDescription: 'successful operation',
    })
    .input(
      type({
        id: type('string'),
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    ),
}
