import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      categoryFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      group: z.coerce.bigint().pipe(z.int64()),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      pageSize: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      quickDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      locales: z.string().exactOptional(),
      tagstring: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      categoryFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      quickDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      locales: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
      z.object({
        getParentPost: z.stringbool(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        parentPostId: z.coerce.bigint().pipe(z.int64()),
        replySize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        rootThreadMode: z.stringbool(),
        sortMode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        showbanned: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: ForumPostSearchResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
      z.object({
        childPostId: z.coerce.bigint().pipe(z.int64()),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        replySize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        rootThreadMode: z.stringbool(),
        sortMode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        showbanned: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: ForumPostSearchResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      childPostId: z.coerce.bigint().pipe(z.int64()),
      showbanned: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      childPostId: z.coerce.bigint().pipe(z.int64()),
      showbanned: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ contentId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ partialtag: z.string().exactOptional() }))
  .output(
    z.object({
      Response: z.array(TagsModelsContractsTagResponseSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ topicId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
  )
  .output(
    z.object({
      Response: z.array(ForumForumRecruitmentDetailSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
