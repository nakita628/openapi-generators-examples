import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      categoryFilter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      group: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quickDate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      locales: v.optional(v.string()),
      tagstring: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: ForumPostSearchResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
    v.object({
      categoryFilter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      quickDate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      locales: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: ForumPostSearchResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
      v.object({
        getParentPost: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        parentPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        replySize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        rootThreadMode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        sortMode: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        showbanned: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: ForumPostSearchResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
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
      v.object({
        childPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        replySize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        rootThreadMode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        sortMode: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        showbanned: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: ForumPostSearchResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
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
    v.object({
      childPostId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      showbanned: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: ForumPostSearchResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
    v.object({
      childPostId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      showbanned: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: ForumPostSearchResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
    v.object({
      contentId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
  .input(v.object({ partialtag: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        Response: v.array(TagsModelsContractsTagResponseSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
    v.object({
      topicId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: ForumPostSearchResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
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
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(ForumForumRecruitmentDetailSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
