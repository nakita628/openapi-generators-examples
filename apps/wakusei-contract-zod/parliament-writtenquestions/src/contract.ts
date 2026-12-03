import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnsweredSchema,
  DailyReportViewModelSearchResultSchema,
  HouseEnumSchema,
  QuestionStatusEnumSchema,
  QuestionsViewModelItemSchema,
  QuestionsViewModelSearchResultSchema,
  StatementsViewModelItemSchema,
  StatementsViewModelSearchResultSchema,
} from './components'

export const contract = {
  getApiDailyreportsDailyreports: oc
    .route({
      method: 'GET',
      path: '/api/dailyreports/dailyreports',
      tags: ['DailyReports'],
      summary: 'Returns a list of daily reports',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dateFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        dateTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
      }),
    )
    .output(DailyReportViewModelSearchResultSchema),
  getApiWrittenquestionsQuestions: oc
    .route({
      method: 'GET',
      path: '/api/writtenquestions/questions',
      tags: ['WrittenQuestions'],
      summary: 'Returns a list of written questions',
      successDescription: 'Success',
    })
    .input(
      z.object({
        askingMemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Written questions asked by member with member ID specified' }),
          )
          .exactOptional(),
        answeringMemberId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({
                description: 'Written questions answered by member with member ID specified',
              }),
          )
          .exactOptional(),
        tabledWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        tabledWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        answered: AnsweredSchema.exactOptional(),
        answeredWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        answeredWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        questionStatus: QuestionStatusEnumSchema.exactOptional(),
        includeWithdrawn: z
          .stringbool()
          .meta({ description: 'Include written questions that have been withdrawn' })
          .exactOptional(),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
        correctedWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        correctedWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({
            description:
              'Written questions / statements containing the search term specified, searches item content',
          })
          .exactOptional(),
        uIN: z
          .string()
          .nullable()
          .meta({ description: 'Written questions / statements with the uin specified' })
          .exactOptional(),
        answeringBodies: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              }),
          )
          .exactOptional(),
        members: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              }),
          )
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
      }),
    )
    .output(QuestionsViewModelSearchResultSchema),
  getApiWrittenquestionsQuestionsDateUin: oc
    .route({
      method: 'GET',
      path: '/api/writtenquestions/questions/{date}/{uin}',
      tags: ['WrittenQuestions'],
      summary: 'Returns a written question',
      successDescription: 'Success',
    })
    .input(
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Written question on date specified' }),
        uin: z.string().nullable().meta({ description: 'Written question with uid specified' }),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
      }),
    )
    .output(QuestionsViewModelItemSchema),
  getApiWrittenquestionsQuestionsId: oc
    .route({
      method: 'GET',
      path: '/api/writtenquestions/questions/{id}',
      tags: ['WrittenQuestions'],
      summary: 'Returns a written question',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'written question with ID specified' }),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the result' })
          .exactOptional(),
      }),
    )
    .output(QuestionsViewModelItemSchema),
  getApiWrittenstatementsStatements: oc
    .route({
      method: 'GET',
      path: '/api/writtenstatements/statements',
      tags: ['WrittenStatements'],
      summary: 'Returns a list of written statements',
      successDescription: 'Success',
    })
    .input(
      z.object({
        madeWhenFrom: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written statements made on or after the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        madeWhenTo: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Written statements made on or before the date specified. Date format yyyy-mm-dd',
          })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({
            description:
              'Written questions / statements containing the search term specified, searches item content',
          })
          .exactOptional(),
        uIN: z
          .string()
          .nullable()
          .meta({ description: 'Written questions / statements with the uin specified' })
          .exactOptional(),
        answeringBodies: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the answering bodies with the IDs specified',
              }),
          )
          .exactOptional(),
        members: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Written questions / statements relating to the members with the IDs specified',
              }),
          )
          .exactOptional(),
        house: HouseEnumSchema.exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to skip, default is 0' }),
          )
          .exactOptional(),
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Number of records to take, default is 20' }),
          )
          .exactOptional(),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
      }),
    )
    .output(StatementsViewModelSearchResultSchema),
  getApiWrittenstatementsStatementsDateUin: oc
    .route({
      method: 'GET',
      path: '/api/writtenstatements/statements/{date}/{uin}',
      tags: ['WrittenStatements'],
      summary: 'Returns a written statemnet',
      successDescription: 'Success',
    })
    .input(
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Written statement on date specified' }),
        uin: z.string().nullable().meta({ description: 'Written statement with uid specified' }),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
      }),
    )
    .output(StatementsViewModelItemSchema),
  getApiWrittenstatementsStatementsId: oc
    .route({
      method: 'GET',
      path: '/api/writtenstatements/statements/{id}',
      tags: ['WrittenStatements'],
      summary: 'Returns a written statement',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Written statement with ID specified' }),
        expandMember: z
          .stringbool()
          .meta({ description: 'Expand the details of Members in the results' })
          .exactOptional(),
      }),
    )
    .output(StatementsViewModelSearchResultSchema),
}
