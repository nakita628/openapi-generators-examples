import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ObjectFormatNameSchema, RepositorySchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrgOrgRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String,
          auto_init: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the repository should be auto-initialized?',
            }),
          ),
          default_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'DefaultBranch of the repository (used when initializes and in template)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the repository to create' }),
          ),
          gitignores: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gitignores to use' }),
          ),
          issue_labels: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label-Set to use' }),
          ),
          license: Schema.optionalKey(Schema.String.annotate({ description: 'License to use' })),
          name: Schema.String.annotate({ description: 'Name of the repository to create' }),
          object_format_name: Schema.optionalKey(
            ObjectFormatNameSchema.annotate({
              description:
                'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            }),
          ),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the repository is private' }),
          ),
          readme: Schema.optionalKey(
            Schema.String.annotate({ description: 'Readme of the repository to create' }),
          ),
          template: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the repository is template' }),
          ),
          trust_model: Schema.optionalKey(
            Schema.Literals([
              'default',
              'collaborator',
              'committer',
              'collaboratorcommitter',
            ]).annotate({ description: 'TrustModel of the repository' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
