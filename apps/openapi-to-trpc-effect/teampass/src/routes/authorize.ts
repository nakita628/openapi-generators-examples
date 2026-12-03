import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  postAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ login: Schema.String, password: Schema.String, apikey: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          teampass_version: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+\.\d+$/)).annotate({
            description:
              'Complete TeamPass server release version returned in the response body, outside the JWT.',
            jsonSchemaExamples: ['3.2.1.2'],
          }),
          teampass_version_major: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+$/)).annotate(
            {
              description:
                'Base TeamPass server version (major.minor.patch) returned in the response body.',
              jsonSchemaExamples: ['3.2.1'],
            },
          ),
          teampass_version_minor: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Final TeamPass release revision component returned in the response body.',
            jsonSchemaExamples: ['2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
