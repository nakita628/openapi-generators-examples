import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppInstances = os.getAppInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppInstances = os.postAppInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppInstancesAppInstanceArnAdmins = os.getAppInstancesAppInstanceArnAdmins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppInstancesAppInstanceArnAdmins = os.postAppInstancesAppInstanceArnAdmins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppInstancesAppInstanceArn = os.getAppInstancesAppInstanceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAppInstancesAppInstanceArn = os.putAppInstancesAppInstanceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppInstancesAppInstanceArn = os.deleteAppInstancesAppInstanceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn =
  os.getAppInstancesAppInstanceArnAdminsAppInstanceAdminArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn =
  os.deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppInstancesAppInstanceArnStreamingConfigurations =
  os.getAppInstancesAppInstanceArnStreamingConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppInstancesAppInstanceArnStreamingConfigurations =
  os.putAppInstancesAppInstanceArnStreamingConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppInstancesAppInstanceArnStreamingConfigurations =
  os.deleteAppInstancesAppInstanceArnStreamingConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppInstancesAppInstanceArnRetentionSettings =
  os.getAppInstancesAppInstanceArnRetentionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppInstancesAppInstanceArnRetentionSettings =
  os.putAppInstancesAppInstanceArnRetentionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
