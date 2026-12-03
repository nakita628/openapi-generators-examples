import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnsweredSchema,
  DailyReportViewModelSearchResultSchema,
  HouseEnumSchema,
  QuestionStatusEnumSchema,
  QuestionsViewModelItemSchema,
  QuestionsViewModelSearchResultSchema,
  StatementsViewModelItemSchema,
  StatementsViewModelSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiDailyreportsDailyreports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
            }),
          ),
          dateTo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
            }),
          ),
          house: Schema.optionalKey(HouseEnumSchema),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to skip, default is 0' }),
          ),
          take: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to take, default is 20' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DailyReportViewModelSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          askingMemberId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: 'Written questions asked by member with member ID specified',
            }),
          ),
          answeringMemberId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({
              description: 'Written questions answered by member with member ID specified',
            }),
          ),
          tabledWhenFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
            }),
          ),
          tabledWhenTo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
            }),
          ),
          answered: Schema.optionalKey(AnsweredSchema),
          answeredWhenFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
            }),
          ),
          answeredWhenTo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
            }),
          ),
          questionStatus: Schema.optionalKey(QuestionStatusEnumSchema),
          includeWithdrawn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include written questions that have been withdrawn',
            }),
          ),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Expand the details of Members in the results',
            }),
          ),
          correctedWhenFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
            }),
          ),
          correctedWhenTo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Written questions / statements containing the search term specified, searches item content',
            }),
          ),
          uIN: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Written questions / statements with the uin specified',
            }),
          ),
          answeringBodies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Written questions / statements relating to the answering bodies with the IDs specified',
            }),
          ),
          members: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Written questions / statements relating to the members with the IDs specified',
            }),
          ),
          house: Schema.optionalKey(HouseEnumSchema),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to skip, default is 0' }),
          ),
          take: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to take, default is 20' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuestionsViewModelSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestionsDateUin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Written question on date specified' }),
          uin: Schema.NullOr(Schema.String).annotate({
            description: 'Written question with uid specified',
          }),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Expand the details of Members in the results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuestionsViewModelItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenquestionsQuestionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'written question with ID specified',
          }),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Expand the details of Members in the result' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuestionsViewModelItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          madeWhenFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written statements made on or after the date specified. Date format yyyy-mm-dd',
            }),
          ),
          madeWhenTo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Written statements made on or before the date specified. Date format yyyy-mm-dd',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Written questions / statements containing the search term specified, searches item content',
            }),
          ),
          uIN: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Written questions / statements with the uin specified',
            }),
          ),
          answeringBodies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Written questions / statements relating to the answering bodies with the IDs specified',
            }),
          ),
          members: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Written questions / statements relating to the members with the IDs specified',
            }),
          ),
          house: Schema.optionalKey(HouseEnumSchema),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to skip, default is 0' }),
          ),
          take: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Number of records to take, default is 20' }),
          ),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Expand the details of Members in the results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementsViewModelSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatementsDateUin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Written statement on date specified' }),
          uin: Schema.NullOr(Schema.String).annotate({
            description: 'Written statement with uid specified',
          }),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Expand the details of Members in the results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementsViewModelItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWrittenstatementsStatementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Written statement with ID specified',
          }),
          expandMember: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Expand the details of Members in the results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementsViewModelSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
