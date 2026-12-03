import { oc } from '@orpc/contract'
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
      z.object({
        id: z.string(),
        embedUrl: z.string().meta({ description: 'The url of the embeded video' }).exactOptional(),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: z.string().meta({ description: 'The url of the video' }),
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
      z.object({
        id: z.string(),
        embedUrl: z.string().meta({ description: 'The url of the embeded video' }).exactOptional(),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: z.string().meta({ description: 'The url of the video' }),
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
    ),
}
