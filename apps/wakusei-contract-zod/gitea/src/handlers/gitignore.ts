import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGitignoreTemplates = os.getGitignoreTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGitignoreTemplatesName = os.getGitignoreTemplatesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
