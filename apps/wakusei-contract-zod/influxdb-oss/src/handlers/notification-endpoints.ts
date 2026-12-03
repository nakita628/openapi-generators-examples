import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationEndpoints = os.getNotificationEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationEndpoints = os.postNotificationEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationEndpointsEndpointID = os.getNotificationEndpointsEndpointID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationEndpointsEndpointID = os.putNotificationEndpointsEndpointID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationEndpointsEndpointID =
  os.deleteNotificationEndpointsEndpointID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNotificationEndpointsEndpointID = os.patchNotificationEndpointsEndpointID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationEndpointsEndpointIDLabels =
  os.getNotificationEndpointsEndpointIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationEndpointsEndpointIDLabels =
  os.postNotificationEndpointsEndpointIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationEndpointsEndpointIDLabelsLabelID =
  os.deleteNotificationEndpointsEndpointIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
