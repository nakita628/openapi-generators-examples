import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsMultiple = os.getGroupsMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsSubscribe = os.postGroupsSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdAnswers = os.postGroupsGroupIdAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdContact = os.postGroupsGroupIdContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdUnsubscribe = os.postGroupsGroupIdUnsubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
