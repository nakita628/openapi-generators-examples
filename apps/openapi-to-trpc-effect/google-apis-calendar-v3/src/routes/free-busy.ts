import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FreeBusyRequestItemSchema, FreeBusyResponseSchema } from '../components'

const t = initTRPC.create()

export const freeBusyRouter = t.router({
  postFreeBusy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          calendarExpansionMax: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
            }),
          ),
          groupExpansionMax: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(FreeBusyRequestItemSchema).annotate({
              description: 'List of calendars and/or groups to query.',
            }),
          ),
          timeMax: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The end of the interval for the query formatted as per RFC3339.',
            }),
          ),
          timeMin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The start of the interval for the query formatted as per RFC3339.',
            }),
          ),
          timeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
            description: 'Time zone used in the response. Optional. The default is UTC.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FreeBusyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
