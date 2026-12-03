import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          SearchTerm: v.pipe(
            v.nullable(v.string()),
            v.description('Divisions containing search term within title or number'),
          ),
          MemberId: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Divisions returning Member with Member ID voting records'),
          ),
          IncludeWhenMemberWasTeller: v.pipe(
            v.nullable(v.boolean()),
            v.description('Divisions where member was a teller as well as if they actually voted'),
          ),
          StartDate: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            ),
          ),
          EndDate: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            ),
          ),
          DivisionNumber: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            ),
          ),
          'TotalVotesCast.Comparator': ComparatorsSchema,
          'TotalVotesCast.ValueToCompare': v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
          'Majority.Comparator': ComparatorsSchema,
          'Majority.ValueToCompare': v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        }),
      ),
    )
    .output(DivisionGroupByPartyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsMembervoting: t.procedure
    .input(
      v.object({
        MemberId: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          v.description('Id number of a Member whose voting records are to be returned'),
        ),
        SearchTerm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Divisions containing search term within title or number'),
          ),
        ),
        IncludeWhenMemberWasTeller: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Divisions where member was a teller as well as if they actually voted'),
          ),
        ),
        StartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            ),
          ),
        ),
        EndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            ),
          ),
        ),
        DivisionNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            ),
          ),
        ),
        'TotalVotesCast.Comparator': v.optional(ComparatorsSchema),
        'TotalVotesCast.ValueToCompare': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        ),
        'Majority.Comparator': v.optional(ComparatorsSchema),
        'Majority.ValueToCompare': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('The number of records to skip. Must be a positive integer. Default is 0'),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            25,
          ),
          v.description(
            'The number of records to return per page. Must be more than 0. Default is 25',
          ),
        ),
      }),
    )
    .output(MemberVotingRecordViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearch: t.procedure
    .input(
      v.object({
        SearchTerm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Divisions containing search term within title or number'),
          ),
        ),
        MemberId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Divisions returning Member with Member ID voting records'),
          ),
        ),
        IncludeWhenMemberWasTeller: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Divisions where member was a teller as well as if they actually voted'),
          ),
        ),
        StartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            ),
          ),
        ),
        EndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            ),
          ),
        ),
        DivisionNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            ),
          ),
        ),
        'TotalVotesCast.Comparator': v.optional(ComparatorsSchema),
        'TotalVotesCast.ValueToCompare': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        ),
        'Majority.Comparator': v.optional(ComparatorsSchema),
        'Majority.ValueToCompare': v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('The number of records to skip. Must be a positive integer. Default is 0'),
        ),
        take: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            25,
          ),
          v.description(
            'The number of records to return per page. Must be more than 0. Default is 25',
          ),
        ),
      }),
    )
    .output(v.array(DivisionViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsSearchTotalResults: t.procedure
    .input(
      v.partial(
        v.object({
          SearchTerm: v.pipe(
            v.nullable(v.string()),
            v.description('Divisions containing search term within title or number'),
          ),
          MemberId: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Divisions returning Member with Member ID voting records'),
          ),
          IncludeWhenMemberWasTeller: v.pipe(
            v.nullable(v.boolean()),
            v.description('Divisions where member was a teller as well as if they actually voted'),
          ),
          StartDate: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
            ),
          ),
          EndDate: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
            ),
          ),
          DivisionNumber: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
            ),
          ),
          'TotalVotesCast.Comparator': ComparatorsSchema,
          'TotalVotesCast.ValueToCompare': v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
          'Majority.Comparator': ComparatorsSchema,
          'Majority.ValueToCompare': v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('value to compare to with the operator provided'),
          ),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataDivisionsDivisionId: t.procedure
    .input(
      v.object({
        divisionId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Division with ID specified'),
        ),
      }),
    )
    .output(DivisionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
