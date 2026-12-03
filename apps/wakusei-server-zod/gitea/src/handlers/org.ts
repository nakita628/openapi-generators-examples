import { os } from '@orpc/server'
import * as z from 'zod'
import { ObjectFormatNameSchema, RepositorySchema } from '../components'

export const postOrgOrgRepos = os
  .route({
    method: 'POST',
    path: '/org/{org}/repos',
    tags: ['organization'],
    summary: 'Create a repository in an organization',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Repository',
  })
  .input(
    z.object({
      org: z.string(),
      auto_init: z
        .boolean()
        .meta({ description: 'Whether the repository should be auto-initialized?' })
        .exactOptional(),
      default_branch: z
        .string()
        .meta({
          description: 'DefaultBranch of the repository (used when initializes and in template)',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Description of the repository to create' })
        .exactOptional(),
      gitignores: z.string().meta({ description: 'Gitignores to use' }).exactOptional(),
      issue_labels: z.string().meta({ description: 'Label-Set to use' }).exactOptional(),
      license: z.string().meta({ description: 'License to use' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the repository to create' }),
      object_format_name: ObjectFormatNameSchema.meta({
        description:
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
      }).exactOptional(),
      private: z
        .boolean()
        .meta({ description: 'Whether the repository is private' })
        .exactOptional(),
      readme: z
        .string()
        .meta({ description: 'Readme of the repository to create' })
        .exactOptional(),
      template: z
        .boolean()
        .meta({ description: 'Whether the repository is template' })
        .exactOptional(),
      trust_model: z
        .enum(['default', 'collaborator', 'committer', 'collaboratorcommitter'])
        .meta({ description: 'TrustModel of the repository' })
        .exactOptional(),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
