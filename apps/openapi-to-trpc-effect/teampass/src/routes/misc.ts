import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const miscRouter = t.router({
  getMiscRefreshExtensionSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_fqdn: Schema.String,
          extension_key: Schema.String,
          extension_url: Schema.String,
          teampass_version: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+\.\d+$/)).annotate({
            description:
              'Complete TeamPass server release version, refreshed independently of authentication.',
            jsonSchemaExamples: ['3.2.1.2'],
          }),
          teampass_version_major: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+$/)).annotate(
            {
              description: 'Base TeamPass server version (major.minor.patch).',
              jsonSchemaExamples: ['3.2.1'],
            },
          ),
          teampass_version_minor: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Final TeamPass release revision component.',
            jsonSchemaExamples: ['2'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMiscRefreshExtensionSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extension_fqdn: Schema.String,
          extension_key: Schema.String,
          extension_url: Schema.String,
          teampass_version: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+\.\d+$/)).annotate({
            description:
              'Complete TeamPass server release version, refreshed independently of authentication.',
            jsonSchemaExamples: ['3.2.1.2'],
          }),
          teampass_version_major: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+$/)).annotate(
            {
              description: 'Base TeamPass server version (major.minor.patch).',
              jsonSchemaExamples: ['3.2.1'],
            },
          ),
          teampass_version_minor: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Final TeamPass release revision component.',
            jsonSchemaExamples: ['2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
