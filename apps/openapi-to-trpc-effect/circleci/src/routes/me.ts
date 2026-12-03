import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          avatar_url: Schema.String.annotate({
            description: "URL to the user's avatar on the VCS",
          }),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the user.',
          }),
          login: Schema.String.annotate({
            description: 'The login information for the user on the VCS.',
          }),
          name: Schema.String.annotate({ description: 'The name of the user.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCollaborations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The UUID of the organization',
            }),
            'vcs-type': Schema.String.annotate({ description: 'The VCS provider' }),
            name: Schema.String.annotate({ description: 'The name of the organization' }),
            avatar_url: Schema.String.annotate({
              description: "URL to the user's avatar on the VCS",
            }),
            slug: Schema.String.annotate({ description: 'The slug of the organization' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
