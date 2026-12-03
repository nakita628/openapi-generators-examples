import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ComparatorsSchema,
  DivisionGroupByPartyViewModelSchema,
  DivisionViewModelSchema,
  MemberVotingRecordViewModelSchema,
} from '../components'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataDivisionsGroupedbyparty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Divisions containing search term within title or number',
            }),
          ),
          MemberId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Divisions returning Member with Member ID voting records',
            }),
          ),
          IncludeWhenMemberWasTeller: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Divisions where member was a teller as well as if they actually voted',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            }),
          ),
          DivisionNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            }),
          ),
          'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
          'Majority.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DivisionGroupByPartyViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsMembervoting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MemberId: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({
            description: 'Id number of a Member whose voting records are to be returned',
          }),
          SearchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Divisions containing search term within title or number',
            }),
          ),
          IncludeWhenMemberWasTeller: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Divisions where member was a teller as well as if they actually voted',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            }),
          ),
          DivisionNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            }),
          ),
          'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
          'Majority.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          skip: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The number of records to skip. Must be a positive integer. Default is 0',
            }),
          take: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of records to return per page. Must be more than 0. Default is 25',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberVotingRecordViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Divisions containing search term within title or number',
            }),
          ),
          MemberId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Divisions returning Member with Member ID voting records',
            }),
          ),
          IncludeWhenMemberWasTeller: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Divisions where member was a teller as well as if they actually voted',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            }),
          ),
          DivisionNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            }),
          ),
          'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
          'Majority.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          skip: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The number of records to skip. Must be a positive integer. Default is 0',
            }),
          take: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description:
                'The number of records to return per page. Must be more than 0. Default is 25',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DivisionViewModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearchTotalResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Divisions containing search term within title or number',
            }),
          ),
          MemberId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Divisions returning Member with Member ID voting records',
            }),
          ),
          IncludeWhenMemberWasTeller: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Divisions where member was a teller as well as if they actually voted',
            }),
          ),
          StartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            }),
          ),
          EndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            }),
          ),
          DivisionNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            }),
          ),
          'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
          'TotalVotesCast.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
          'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
          'Majority.ValueToCompare': Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'value to compare to with the operator provided',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsDivisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          divisionId: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Division with ID specified',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DivisionViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
