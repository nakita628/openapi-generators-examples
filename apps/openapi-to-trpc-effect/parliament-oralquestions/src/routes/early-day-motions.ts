import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const EarlyDayMotionsRouter = t.router({
  getEarlyDayMotionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'parameters.edmIds': Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())),
          ),
          'parameters.uINWithAmendmentSuffix': Schema.optionalKey(Schema.String),
          'parameters.searchTerm': Schema.optionalKey(Schema.String),
          'parameters.currentStatusDateStart': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'parameters.currentStatusDateEnd': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'parameters.isPrayer': Schema.optionalKey(Schema.Boolean),
          'parameters.memberId': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'parameters.includeSponsoredByMember': Schema.optionalKey(Schema.Boolean),
          'parameters.tabledStartDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'parameters.tabledEndDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'parameters.statuses': Schema.optionalKey(
            Schema.Array(Schema.Literals(['Published', 'Withdrawn'])),
          ),
          'parameters.orderBy': Schema.optionalKey(
            Schema.Literals([
              'DateTabledAsc',
              'DateTabledDesc',
              'TitleAsc',
              'TitleDesc',
              'SignatureCountAsc',
              'SignatureCountDesc',
            ]),
          ),
          'parameters.skip': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'parameters.take': Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
