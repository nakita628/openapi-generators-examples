import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTestRenderTemplate = os.getActionTestRenderTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionTestRenderTemplate = os.postActionTestRenderTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
