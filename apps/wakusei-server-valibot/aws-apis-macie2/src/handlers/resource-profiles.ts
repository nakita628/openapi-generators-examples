import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ nextToken: v.optional(v.string()), resourceArn: v.string() }))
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
      resourceArn: v.string(),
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
    v.object({
      resourceArn: v.string(),
      suppressDataIdentifiers: v.optional(
        v.pipe(
          v.array(SuppressDataIdentifierSchema),
          v.description(
            "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
          ),
        ),
      ),
    }),
  )
  .output(UpdateResourceProfileDetectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
