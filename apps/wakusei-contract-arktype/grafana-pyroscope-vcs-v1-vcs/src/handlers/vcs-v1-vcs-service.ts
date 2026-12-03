import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVcsV1VCSServiceGetCommit = os.postVcsV1VCSServiceGetCommit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVcsV1VCSServiceGetCommits = os.postVcsV1VCSServiceGetCommits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVcsV1VCSServiceGetFile = os.postVcsV1VCSServiceGetFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVcsV1VCSServiceGithubApp = os.postVcsV1VCSServiceGithubApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVcsV1VCSServiceGithubLogin = os.postVcsV1VCSServiceGithubLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVcsV1VCSServiceGithubRefresh = os.postVcsV1VCSServiceGithubRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
