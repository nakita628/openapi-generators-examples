import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTopicAttributes = os.getActionGetTopicAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetTopicAttributes = os.postActionGetTopicAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
