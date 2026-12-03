import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  SuppressDataIdentifierSchema,
  UpdateResourceProfileDetectionsResponseSchema,
} from '../components'

export const getResourceProfilesArtifactsResourceArn = os
  .route({
    method: 'GET',
    path: '/resource-profiles/artifacts#resourceArn',
    description:
      'Retrieves information about objects that were selected from an S3 bucket for automated sensitive data discovery.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional(), resourceArn: z.string() }))
  .output(ListResourceProfileArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourceProfilesDetectionsResourceArn = os
  .route({
    method: 'GET',
    path: '/resource-profiles/detections#resourceArn',
    description:
      'Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceArn: z.string(),
    }),
  )
  .output(ListResourceProfileDetectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourceProfilesDetectionsResourceArn = os
  .route({
    method: 'PATCH',
    path: '/resource-profiles/detections#resourceArn',
    description: 'Updates the sensitivity scoring settings for an S3 bucket.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      suppressDataIdentifiers: z
        .array(SuppressDataIdentifierSchema)
        .meta({
          description:
            "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        })
        .exactOptional(),
    }),
  )
  .output(UpdateResourceProfileDetectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
