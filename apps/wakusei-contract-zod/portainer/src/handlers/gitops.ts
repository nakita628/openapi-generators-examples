import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGitopsRepoFilePreview = os.postGitopsRepoFilePreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGitopsSources = os.getGitopsSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsSourcesId = os.getGitopsSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGitopsSourcesId = os.putGitopsSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGitopsSourcesId = os.deleteGitopsSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGitopsSourcesIdAccess = os.putGitopsSourcesIdAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGitopsSourcesIdTest = os.postGitopsSourcesIdTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsSourcesIdWorkflows = os.getGitopsSourcesIdWorkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGitopsSourcesGit = os.postGitopsSourcesGit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsSourcesSummary = os.getGitopsSourcesSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGitopsSourcesTest = os.postGitopsSourcesTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsWorkflows = os.getGitopsWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsWorkflowsId = os.getGitopsWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitopsWorkflowsSummary = os.getGitopsWorkflowsSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
