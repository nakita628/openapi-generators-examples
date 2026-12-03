import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscribers = os.getSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscribers = os.postSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscribers = os.deleteSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscribersId = os.getSubscribersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscribersId = os.putSubscribersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscribersId = os.deleteSubscribersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscribersLists = os.putSubscribersLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscribersListsId = os.putSubscribersListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscribersBlocklist = os.putSubscribersBlocklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscribersIdBlocklist = os.putSubscribersIdBlocklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscribersIdExport = os.getSubscribersIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscribersIdBounces = os.getSubscribersIdBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscribersIdBounces = os.deleteSubscribersIdBounces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscribersIdOptin = os.postSubscribersIdOptin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscribersQueryDelete = os.postSubscribersQueryDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubscribersQueryBlocklist = os.putSubscribersQueryBlocklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubscribersQueryLists = os.putSubscribersQueryLists.handler(async ({ input }) => { throw new Error('Not implemented') })
