import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamTeamname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "URL of the Teams's JSON representation." }),
          ),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
            }),
          ),
          logo_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
            }),
          ),
          members: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The user objects that generate a team member.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The displayed team name.' }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the Team profile.' }),
          ),
          sub: Schema.String.annotate({
            description:
              'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
