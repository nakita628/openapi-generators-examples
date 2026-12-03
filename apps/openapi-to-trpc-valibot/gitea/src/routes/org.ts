import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ObjectFormatNameSchema, RepositorySchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrgOrgRepos: t.procedure
    .input(
      v.object({
        org: v.string(),
        auto_init: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
        ),
        default_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DefaultBranch of the repository (used when initializes and in template)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
        issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
        license: v.optional(v.pipe(v.string(), v.description('License to use'))),
        name: v.pipe(v.string(), v.description('Name of the repository to create')),
        object_format_name: v.optional(
          v.pipe(
            ObjectFormatNameSchema,
            v.description(
              'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            ),
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
        template: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is template')),
        ),
        trust_model: v.optional(
          v.pipe(
            v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
            v.description('TrustModel of the repository'),
          ),
        ),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
