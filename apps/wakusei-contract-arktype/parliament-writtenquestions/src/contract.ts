import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'dateFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
          ),
        'dateTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
          ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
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
      type({
        'askingMemberId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Written questions asked by member with member ID specified'),
        ),
        'answeringMemberId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Written questions answered by member with member ID specified'),
        ),
        'tabledWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
          ),
        'tabledWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
          ),
        'answered?': AnsweredSchema,
        'answeredWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
          ),
        'answeredWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
          ),
        'questionStatus?': QuestionStatusEnumSchema,
        'includeWithdrawn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include written questions that have been withdrawn'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
        'correctedWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
          ),
        'correctedWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
          ),
        'searchTerm?': type('string | null').describe(
          'Written questions / statements containing the search term specified, searches item content',
        ),
        'uIN?': type('string | null').describe(
          'Written questions / statements with the uin specified',
        ),
        'answeringBodies?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the answering bodies with the IDs specified',
            ),
        ),
        'members?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the members with the IDs specified',
            ),
        ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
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
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written question on date specified'),
        uin: type('string | null').describe('Written question with uid specified'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('written question with ID specified'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the result'),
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
      type({
        'madeWhenFrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written statements made on or after the date specified. Date format yyyy-mm-dd',
          ),
        'madeWhenTo?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Written statements made on or before the date specified. Date format yyyy-mm-dd',
          ),
        'searchTerm?': type('string | null').describe(
          'Written questions / statements containing the search term specified, searches item content',
        ),
        'uIN?': type('string | null').describe(
          'Written questions / statements with the uin specified',
        ),
        'answeringBodies?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the answering bodies with the IDs specified',
            ),
        ),
        'members?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'Written questions / statements relating to the members with the IDs specified',
            ),
        ),
        'house?': HouseEnumSchema,
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to skip, default is 0'),
        ),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
              ),
          )
            .or('null')
            .describe('Number of records to take, default is 20'),
        ),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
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
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Written statement on date specified'),
        uin: type('string | null').describe('Written statement with uid specified'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Written statement with ID specified'),
        'expandMember?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Expand the details of Members in the results'),
      }),
    )
    .output(StatementsViewModelSearchResultSchema),
}
