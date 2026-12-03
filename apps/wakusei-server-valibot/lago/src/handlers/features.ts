import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FeatureBaseInputSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeaturesPaginatedSchema,
} from '../components'

export const getFeatures = os
  .route({
    method: 'GET',
    path: '/features',
    tags: ['features'],
    summary: 'List all features',
    description:
      'This endpoint retrieves all existing features that represent entitlement components of your application.',
    successDescription: 'List of features',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['seats'] }))),
    }),
  )
  .output(FeaturesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeatures = os
  .route({
    method: 'POST',
    path: '/features',
    tags: ['features'],
    summary: 'Create a feature',
    description:
      'This endpoint creates a new feature representing an entitlement component of your application.',
    successDescription: 'Feature created',
  })
  .input(FeatureCreateInputSchema)
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeaturesCode = os
  .route({
    method: 'GET',
    path: '/features/{code}',
    tags: ['features'],
    summary: 'Retrieve a feature',
    description:
      'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
    successDescription: 'Feature',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }))
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeaturesCode = os
  .route({
    method: 'PUT',
    path: '/features/{code}',
    tags: ['features'],
    summary: 'Update a feature',
    description:
      'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
    successDescription: 'Feature updated',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      feature: FeatureBaseInputSchema,
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeaturesCode = os
  .route({
    method: 'DELETE',
    path: '/features/{code}',
    tags: ['features'],
    summary: 'Delete a feature',
    description:
      'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
    successDescription: 'Feature deleted',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }))
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeaturesCodePrivilegesPrivilegeCode = os
  .route({
    method: 'DELETE',
    path: '/features/{code}/privileges/{privilege_code}',
    tags: ['features'],
    summary: 'Delete a privilege',
    description:
      'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
    successDescription: 'The feature without the deleted privilege.',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
