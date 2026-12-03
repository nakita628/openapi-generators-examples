import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fleetname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "URL of the Fleet's JSON representation." }),
          ),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
            }),
          ),
          logo_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
            }),
          ),
          members: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The client objects included in a fleet.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The displayed fleet name.' }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the Fleet profile.' }),
          ),
          sub: Schema.String.annotate({
            description:
              'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
