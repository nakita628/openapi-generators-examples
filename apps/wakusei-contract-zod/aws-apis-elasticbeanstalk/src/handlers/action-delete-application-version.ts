import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteApplicationVersion = os.getActionDeleteApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteApplicationVersion = os.postActionDeleteApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
