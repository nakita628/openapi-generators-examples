import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      s3: v.optional(
        v.pipe(
          v.partial(
            v.object({
              excludes: v.intersect([
                S3ClassificationScopeExclusionUpdateSchema,
                v.pipe(
                  v.any(),
                  v.description('The names of the S3 buckets to add or remove from the list.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
          ),
        ),
      ),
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
  .input(v.object({ name: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListClassificationScopesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
