import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  StatementGetResponseSchema,
} from '../components'

export const postApiPolicyEngineEvaluate = os
  .route({
    method: 'POST',
    path: '/api/policy-engine/evaluate',
    tags: ['Policy'],
    summary: 'Evaluate Policies',
    description:
      'This endpoint consults all policies and checks the ones that satisfy the request body’s conditions.',
  })
  .input(EvaluatePolicyRequestSchema)
  .output(type(PolicyActionGetResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPolicyEnginePolicies = os
  .route({
    method: 'GET',
    path: '/api/policy-engine/policies',
    tags: ['Policy'],
    summary: 'Get Policy List',
    description:
      'Retrieves a list of all policies in the account and general information of each policy.',
  })
  .output(type(PolicyGetResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPolicyEnginePoliciesId = os
  .route({
    method: 'GET',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Get Policy by ID',
    description: 'Retrieves general information of a policy by its ID.',
  })
  .input(type({ id: type('string') }))
  .output(type(PolicyGetResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPolicyEnginePoliciesId = os
  .route({
    method: 'POST',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Create Policy',
    description: 'Creates a new policy from scratch.',
  })
  .input(
    type({
      id: type('string'),
      description: type('string').describe(
        'Policy description. This description is only for internal use of identification',
      ),
      name: type('string').describe('Policy Name'),
      statements: type(StatementGetResponseSchema)
        .array()
        .describe('Requirements to the Policy be applied'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPolicyEnginePoliciesId = os
  .route({
    method: 'PUT',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Update Policy',
    description: 'Updates an existing policy at your account.',
  })
  .input(
    type({
      id: type('string'),
      description: type('string').describe(
        'Policy description. This description is only for internal use of identification',
      ),
      name: type('string').describe('Policy Name'),
      statements: type(StatementGetResponseSchema)
        .array()
        .describe('Requirements to the Policy be applied'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPolicyEnginePoliciesId = os
  .route({
    method: 'DELETE',
    path: '/api/policy-engine/policies/{id}',
    tags: ['Policy'],
    summary: 'Delete Policy by ID',
    description: 'Deletes a specific policy of the account by its ID.',
    successDescription: '200 OK',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
