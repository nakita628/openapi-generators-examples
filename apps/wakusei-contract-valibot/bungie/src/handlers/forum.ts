import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter =
  os.getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter =
  os.getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode =
  os.getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode =
  os.getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getForumGetPostAndParentChildPostId = os.getForumGetPostAndParentChildPostId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getForumGetPostAndParentAwaitingApprovalChildPostId =
  os.getForumGetPostAndParentAwaitingApprovalChildPostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getForumGetTopicForContentContentId = os.getForumGetTopicForContentContentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getForumGetForumTagSuggestions = os.getForumGetForumTagSuggestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getForumPollTopicId = os.getForumPollTopicId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postForumRecruitSummaries = os.postForumRecruitSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
