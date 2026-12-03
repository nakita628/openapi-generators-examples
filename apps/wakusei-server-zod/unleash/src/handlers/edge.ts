import { os } from '@orpc/server'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
} from '../components'

export const postEdgeValidate = os
  .route({
    method: 'POST',
    path: '/edge/validate',
    tags: ['Unleash Edge'],
    summary: 'Check which tokens are valid',
    description:
      'This operation accepts a list of tokens to validate. Unleash will validate each token you provide. For each valid token you provide, Unleash will return the token along with its type and which projects it has access to.',
    successDescription: 'validatedEdgeTokensSchema',
  })
  .input(TokenStringListSchemaSchema)
  .output(ValidatedEdgeTokensSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeIssueToken = os
  .route({
    method: 'POST',
    path: '/edge/issue-token',
    tags: ['Unleash Edge'],
    summary: 'Get or create valid tokens for the requested environment',
    description:
      'This operation accepts a list of environments/project pairs to return tokens for. If they do not exist, Unleash will generate them',
    successDescription: 'validatedEdgeTokensSchema',
  })
  .input(EdgeEnvironmentProjectsListSchemaSchema)
  .output(ValidatedEdgeTokensSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
