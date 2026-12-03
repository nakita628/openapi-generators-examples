import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPortingOrders = os.getPortingOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortingOrders = os.postPortingOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortingOrdersExceptionTypes = os.getPortingOrdersExceptionTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortingOrdersId = os.getPortingOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePortingOrdersId = os.deletePortingOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPortingOrdersId = os.patchPortingOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortingOrdersIdActionsActivate = os.postPortingOrdersIdActionsActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortingOrdersIdActionsCancel = os.postPortingOrdersIdActionsCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortingOrdersIdActionsConfirm = os.postPortingOrdersIdActionsConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortingOrdersIdActivationJobs = os.getPortingOrdersIdActivationJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortingOrdersIdActivationJobsActivationJobId =
  os.getPortingOrdersIdActivationJobsActivationJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortingOrdersIdComments = os.getPortingOrdersIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortingOrdersIdComments = os.postPortingOrdersIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortingOrdersIdLoaTemplate = os.getPortingOrdersIdLoaTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
