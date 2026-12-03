import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueuesInstanceIdQueueIdAssociateQuickConnects =
  os.postQueuesInstanceIdQueueIdAssociateQuickConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueuesInstanceId = os.putQueuesInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesInstanceIdQueueId = os.getQueuesInstanceIdQueueId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQueuesInstanceIdQueueIdDisassociateQuickConnects =
  os.postQueuesInstanceIdQueueIdDisassociateQuickConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesInstanceIdQueueIdQuickConnects =
  os.getQueuesInstanceIdQueueIdQuickConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueuesInstanceIdQueueIdHoursOfOperation =
  os.postQueuesInstanceIdQueueIdHoursOfOperation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueuesInstanceIdQueueIdMaxContacts =
  os.postQueuesInstanceIdQueueIdMaxContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueuesInstanceIdQueueIdName = os.postQueuesInstanceIdQueueIdName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQueuesInstanceIdQueueIdOutboundCallerConfig =
  os.postQueuesInstanceIdQueueIdOutboundCallerConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueuesInstanceIdQueueIdStatus = os.postQueuesInstanceIdQueueIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
