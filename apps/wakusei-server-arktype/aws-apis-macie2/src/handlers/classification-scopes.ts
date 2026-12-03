import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      's3?': type({
        'excludes?': type(S3ClassificationScopeExclusionUpdateSchema).and(
          type('unknown').describe('The names of the S3 buckets to add or remove from the list.'),
        ),
      }).describe(
        'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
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
  .input(type({ 'name?': type('string'), 'nextToken?': type('string') }))
  .output(ListClassificationScopesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
