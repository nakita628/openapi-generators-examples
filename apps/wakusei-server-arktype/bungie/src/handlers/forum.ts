import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  TagsModelsContractsTagResponseSchema,
} from '../components'

export const getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter = os
  .route({
    method: 'GET',
    path: '/Forum/GetTopicsPaged/{page}/{pageSize}/{group}/{sort}/{quickDate}/{categoryFilter}/',
    tags: ['Forum'],
    description: 'Get topics from any forum.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      categoryFilter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      group: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      pageSize: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      quickDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sort: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locales?': type('string'),
      'tagstring?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': ForumPostSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter = os
  .route({
    method: 'GET',
    path: '/Forum/GetCoreTopicsPaged/{page}/{sort}/{quickDate}/{categoryFilter}/',
    tags: ['Forum'],
    description: 'Gets a listing of all topics marked as part of the core group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      categoryFilter: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      quickDate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sort: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locales?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': ForumPostSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode =
  os
    .route({
      method: 'GET',
      path: '/Forum/GetPostsThreadedPaged/{parentPostId}/{page}/{pageSize}/{replySize}/{getParentPost}/{rootThreadMode}/{sortMode}/',
      tags: ['Forum'],
      description:
        'Returns a thread of posts at the given parent, optionally returning replies to those posts as well as the original parent.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        getParentPost: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        parentPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        replySize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        sortMode: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'showbanned?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode =
  os
    .route({
      method: 'GET',
      path: '/Forum/GetPostsThreadedPagedFromChild/{childPostId}/{page}/{pageSize}/{replySize}/{rootThreadMode}/{sortMode}/',
      tags: ['Forum'],
      description:
        'Returns a thread of posts starting at the topicId of the input childPostId, optionally returning replies to those posts as well as the original parent.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        replySize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        sortMode: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'showbanned?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetPostAndParentChildPostId = os
  .route({
    method: 'GET',
    path: '/Forum/GetPostAndParent/{childPostId}/',
    tags: ['Forum'],
    description: 'Returns the post specified and its immediate parent.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      childPostId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'showbanned?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': ForumPostSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetPostAndParentAwaitingApprovalChildPostId = os
  .route({
    method: 'GET',
    path: '/Forum/GetPostAndParentAwaitingApproval/{childPostId}/',
    tags: ['Forum'],
    description:
      'Returns the post specified and its immediate parent of posts that are awaiting approval.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      childPostId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'showbanned?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': ForumPostSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetTopicForContentContentId = os
  .route({
    method: 'GET',
    path: '/Forum/GetTopicForContent/{contentId}/',
    tags: ['Forum'],
    description: "Gets the post Id for the given content item's comments, if it exists.",
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      contentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumGetForumTagSuggestions = os
  .route({
    method: 'GET',
    path: '/Forum/GetForumTagSuggestions/',
    tags: ['Forum'],
    description:
      'Gets tag suggestions based on partial text entry, matching them with other tags previously used in the forums.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(type({ 'partialtag?': type('string') }))
  .output(
    type({
      'Response?': type(TagsModelsContractsTagResponseSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForumPollTopicId = os
  .route({
    method: 'GET',
    path: '/Forum/Poll/{topicId}/',
    tags: ['Forum'],
    description: 'Gets the specified forum poll.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      topicId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': ForumPostSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForumRecruitSummaries = os
  .route({
    method: 'POST',
    path: '/Forum/Recruit/Summaries/',
    tags: ['Forum'],
    description:
      'Allows the caller to get a list of to 25 recruitment thread summary information objects.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  )
  .output(
    type({
      'Response?': type(ForumForumRecruitmentDetailSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
