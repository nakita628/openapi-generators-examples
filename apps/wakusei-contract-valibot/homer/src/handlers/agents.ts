import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgentsSubscriptions = os.getAgentsSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentsSubscriptions = os.postAgentsSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentsSubscriptionsSubscriptionId = os.getAgentsSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAgentsSubscriptionsSubscriptionId = os.putAgentsSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAgentsSubscriptionsSubscriptionId =
  os.deleteAgentsSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentsTypes = os.getAgentsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentsTypesType = os.getAgentsTypesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgentsSearch = os.postAgentsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
