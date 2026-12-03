import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchUpdatePresentationResponseSchema,
  PageSchema,
  PresentationSchema,
  RequestSchema,
  SizeSchema,
  ThumbnailSchema,
  WriteControlSchema,
} from '../components'

export const postV1Presentations = os
  .route({
    method: 'POST',
    path: '/v1/presentations',
    tags: ['presentations'],
    description:
      'Creates a blank presentation using the title given in the request. If a `presentationId` is provided, it is used as the ID of the new presentation. Otherwise, a new ID is generated. Other fields in the request, including any provided content, are ignored. Returns the created presentation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      layouts: z
        .array(PageSchema)
        .meta({
          description:
            'The layouts in the presentation. A layout is a template that determines how content is arranged and styled on the slides that inherit from that layout.',
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({ description: 'The locale of the presentation, as an IETF BCP 47 language tag.' })
        .exactOptional(),
      masters: z
        .array(PageSchema)
        .meta({
          description:
            'The slide masters in the presentation. A slide master contains all common page elements and the common properties for a set of layouts. They serve three purposes: - Placeholder shapes on a master contain the default text styles and shape properties of all placeholder shapes on pages that use that master. - The master page properties define the common page properties inherited by its layouts. - Any other shapes on the master slide appear on all slides using that master, regardless of their layout.',
        })
        .exactOptional(),
      notesMaster: PageSchema.exactOptional(),
      pageSize: SizeSchema.exactOptional(),
      presentationId: z
        .string()
        .meta({ description: 'The ID of the presentation.' })
        .exactOptional(),
      revisionId: z
        .string()
        .meta({
          description:
            "Output only. The revision ID of the presentation. Can be used in update requests to assert the presentation revision hasn't changed since the last read operation. Only populated if the user has edit access to the presentation. The revision ID is not a sequential number but a nebulous string. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the presentation has not changed. Conversely, a changed ID (for the same presentation and user) usually means the presentation has been updated. However, a changed ID can also be due to internal factors such as ID format changes.",
        })
        .exactOptional(),
      slides: z
        .array(PageSchema)
        .meta({
          description:
            'The slides in the presentation. A slide inherits properties from a slide layout.',
        })
        .exactOptional(),
      title: z.string().meta({ description: 'The title of the presentation.' }).exactOptional(),
    }),
  )
  .output(PresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PresentationsPresentationId = os
  .route({
    method: 'GET',
    path: '/v1/presentations/{presentationId}',
    tags: ['presentations'],
    description: 'Gets the latest version of the specified presentation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      presentationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(PresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PresentationsPresentationIdPagesPageObjectId = os
  .route({
    method: 'GET',
    path: '/v1/presentations/{presentationId}/pages/{pageObjectId}',
    tags: ['presentations'],
    description: 'Gets the latest version of the specified page in the presentation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      presentationId: z.string(),
      pageObjectId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PresentationsPresentationIdPagesPageObjectIdThumbnail = os
  .route({
    method: 'GET',
    path: '/v1/presentations/{presentationId}/pages/{pageObjectId}/thumbnail',
    tags: ['presentations'],
    description:
      'Generates a thumbnail of the latest version of the specified page in the presentation and returns a URL to the thumbnail image. This request counts as an [expensive read request](/slides/limits) for quota purposes.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      presentationId: z.string(),
      pageObjectId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      'thumbnailProperties.mimeType': z.literal('PNG').exactOptional(),
      'thumbnailProperties.thumbnailSize': z
        .enum(['THUMBNAIL_SIZE_UNSPECIFIED', 'LARGE', 'MEDIUM', 'SMALL'])
        .exactOptional(),
    }),
  )
  .output(ThumbnailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PresentationsPresentationIdBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v1/presentations/{presentationId}:batchUpdate',
    tags: ['presentations'],
    description:
      'Applies one or more updates to the presentation. Each request is validated before being applied. If any request is not valid, then the entire request will fail and nothing will be applied. Some requests have replies to give you some information about how they are applied. Other requests do not need to return information; these each return an empty reply. The order of replies matches that of the requests. For example, suppose you call batchUpdate with four updates, and only the third one returns information. The response would have two empty replies: the reply to the third request, and another empty reply, in that order. Because other users may be editing the presentation, the presentation might not exactly reflect your changes: your changes may be altered with respect to collaborator changes. If there are no collaborators, the presentation should reflect your changes. In any case, the updates in your request are guaranteed to be applied together atomically.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      presentationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requests: z
        .array(RequestSchema)
        .meta({ description: 'A list of updates to apply to the presentation.' })
        .exactOptional(),
      writeControl: WriteControlSchema.exactOptional(),
    }),
  )
  .output(BatchUpdatePresentationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
