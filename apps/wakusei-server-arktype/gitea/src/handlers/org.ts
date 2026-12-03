import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      org: type('string'),
      'auto_init?': type('boolean').describe('Whether the repository should be auto-initialized?'),
      'default_branch?': type('string').describe(
        'DefaultBranch of the repository (used when initializes and in template)',
      ),
      'description?': type('string').describe('Description of the repository to create'),
      'gitignores?': type('string').describe('Gitignores to use'),
      'issue_labels?': type('string').describe('Label-Set to use'),
      'license?': type('string').describe('License to use'),
      name: type('string').describe('Name of the repository to create'),
      'object_format_name?': ObjectFormatNameSchema.describe(
        'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
      ),
      'private?': type('boolean').describe('Whether the repository is private'),
      'readme?': type('string').describe('Readme of the repository to create'),
      'template?': type('boolean').describe('Whether the repository is template'),
      'trust_model?': type(
        "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
      ).describe('TrustModel of the repository'),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
