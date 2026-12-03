import { os } from '@orpc/server'
import * as v from 'valibot'
import { ExecuteResponseSchema, ExposedActionResponseSchemaSchema } from '../components'

export const getApiV1Check = os
  .route({
    method: 'GET',
    path: '/api/v1/check/',
    summary: 'Check',
    description: 'Test that the API and auth are working.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ConfigurationLink = os
  .route({
    method: 'GET',
    path: '/api/v1/configuration-link/',
    summary: 'Get Configuration Link',
    description:
      'If the user wants to execute actions that are not exposed, they can\ngo here to configure and expose more.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Exposed = os
  .route({
    method: 'GET',
    path: '/api/v1/exposed/',
    summary: 'List Exposed Actions',
    description: 'List all the currently exposed actions for the given account.',
  })
  .output(ExposedActionResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExposedExposedAppActionIdExecute = os
  .route({
    method: 'POST',
    path: '/api/v1/exposed/{exposed_app_action_id}/execute/',
    summary: 'Execute App Action Endpoint',
    description:
      'Give us a plain english description of exact action you want to do.\nThere should be dynamically generated documentation for this endpoint\nfor each action that is exposed.',
  })
  .input(
    v.object({
      exposed_app_action_id: v.pipe(v.string(), v.regex(/^[A-Z0-9]{26}$/)),
      instructions: v.pipe(
        v.string(),
        v.description('Plain english instructions. Provide as much detail as possible.'),
      ),
      preview_only: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, we will not execute the action, but will return the params of the preview.',
          ),
        ),
      ),
    }),
  )
  .output(ExecuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
