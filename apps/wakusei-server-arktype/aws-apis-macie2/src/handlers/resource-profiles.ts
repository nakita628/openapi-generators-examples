import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'nextToken?': type('string'), resourceArn: type('string') }))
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
      resourceArn: type('string'),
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
    type({
      resourceArn: type('string'),
      'suppressDataIdentifiers?': type(SuppressDataIdentifierSchema)
        .array()
        .describe(
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        ),
    }),
  )
  .output(UpdateResourceProfileDetectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
