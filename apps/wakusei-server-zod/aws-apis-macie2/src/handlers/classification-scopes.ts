import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetClassificationScopeResponseSchema,
  ListClassificationScopesResponseSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  UpdateClassificationScopeResponseSchema,
} from '../components'

export const getClassificationScopesId = os
  .route({
    method: 'GET',
    path: '/classification-scopes/{id}',
    description: 'Retrieves the classification scope settings for an account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(GetClassificationScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClassificationScopesId = os
  .route({
    method: 'PATCH',
    path: '/classification-scopes/{id}',
    description: 'Updates the classification scope settings for an account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      s3: z
        .object({
          excludes: z
            .intersection(
              S3ClassificationScopeExclusionUpdateSchema,
              z
                .any()
                .meta({
                  description: 'The names of the S3 buckets to add or remove from the list.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateClassificationScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationScopes = os
  .route({
    method: 'GET',
    path: '/classification-scopes',
    description: 'Retrieves a subset of information about the classification scope for an account.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().exactOptional(), nextToken: z.string().exactOptional() }))
  .output(ListClassificationScopesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
