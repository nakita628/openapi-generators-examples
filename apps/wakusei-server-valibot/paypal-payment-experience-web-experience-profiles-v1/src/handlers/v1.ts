import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FlowConfigSchema,
  InputFieldsSchema,
  PresentationSchema,
  WebProfileListSchema,
  WebProfileSchema,
} from '../components'

export const getV1PaymentExperienceWebProfiles = os
  .route({
    method: 'GET',
    path: '/v1/payment-experience/web-profiles',
    tags: ['web-profiles'],
    summary: 'List web experience profiles',
    description:
      'Lists the latest 20 web experience profiles for a merchant or subject. To show details for these or additional profiles, you can show web experience profile details by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists the latest 20 profiles that the merchant owns, with details. To show details for these or additional profiles, you can show web experience profile details by ID.',
  })
  .output(WebProfileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentExperienceWebProfiles = os
  .route({
    method: 'POST',
    path: '/v1/payment-experience/web-profiles',
    tags: ['web-profiles'],
    summary: 'Create web experience profile',
    description:
      'Creates a web experience profile. In the JSON request body, specify the profile name and details.',
    successDescription:
      'A successful request, with or without the optional <code>PayPal-Request-Id</code> request header, returns the HTTP <code>201 Created</code> status code and a JSON response body that shows the profile details and the ID of the profile. Any subsequent calls with the same <code>PayPal-Request-Id</code> request header value within a three-hour window returns the HTTP <code>200 OK</code> status code and a JSON response body that shows the profile details and the ID of the profile.',
  })
  .input(WebProfileSchema)
  .output(WebProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentExperienceWebProfilesId = os
  .route({
    method: 'GET',
    path: '/v1/payment-experience/web-profiles/{id}',
    tags: ['web-profiles'],
    summary: 'Show web experience profile details by ID',
    description: 'Shows details for a web experience profile, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the profile details.',
  })
  .input(v.object({ id: v.string() }))
  .output(WebProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PaymentExperienceWebProfilesId = os
  .route({
    method: 'PUT',
    path: '/v1/payment-experience/web-profiles/{id}',
    tags: ['web-profiles'],
    summary: 'Update web experience profile',
    description:
      'Updates a web experience profile, by ID. In the JSON request body, specify the profile details. If your request omits any profile parameters, any previously set values for those parameters are removed.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The web experience profile name. Must be unique for a set of profiles for a merchant.',
        ),
      ),
      temporary: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
          ),
        ),
      ),
      flow_config: v.optional(FlowConfigSchema),
      input_fields: v.optional(InputFieldsSchema),
      presentation: v.optional(PresentationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PaymentExperienceWebProfilesId = os
  .route({
    method: 'DELETE',
    path: '/v1/payment-experience/web-profiles/{id}',
    tags: ['web-profiles'],
    summary: 'Delete web experience profile',
    description: 'Deletes a web experience profile, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1PaymentExperienceWebProfilesId = os
  .route({
    method: 'PATCH',
    path: '/v1/payment-experience/web-profiles/{id}',
    tags: ['web-profiles'],
    summary: 'Partially update web experience profile',
    description:
      'Partially-updates a web experience profile, by ID. In the JSON request body, specify a patch object, the path of the profile location to update, and a new value.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
