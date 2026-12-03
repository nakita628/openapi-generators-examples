import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGithub = os.getGithub.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubApplications = os.getGithubApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubCallback = os.getGithubCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubEmails = os.getGithubEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubKeys = os.getGithubKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubLink = os.getGithubLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGithubLink = os.deleteGithubLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubLogin = os.getGithubLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGithubRedeploy = os.postGithubRedeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubSignup = os.getGithubSignup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGithubSignup = os.postGithubSignup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubUsername = os.getGithubUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
