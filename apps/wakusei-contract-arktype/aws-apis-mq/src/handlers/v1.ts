import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Brokers = os.getV1Brokers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Brokers = os.postV1Brokers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Configurations = os.getV1Configurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Configurations = os.postV1Configurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TagsResourceArn = os.getV1TagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TagsResourceArn = os.postV1TagsResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BrokersBrokerIdUsersUsername = os.getV1BrokersBrokerIdUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BrokersBrokerIdUsersUsername = os.postV1BrokersBrokerIdUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1BrokersBrokerIdUsersUsername = os.putV1BrokersBrokerIdUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BrokersBrokerIdUsersUsername = os.deleteV1BrokersBrokerIdUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BrokersBrokerId = os.getV1BrokersBrokerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1BrokersBrokerId = os.putV1BrokersBrokerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BrokersBrokerId = os.deleteV1BrokersBrokerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TagsResourceArnTagKeys = os.deleteV1TagsResourceArnTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BrokerEngineTypes = os.getV1BrokerEngineTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BrokerInstanceOptions = os.getV1BrokerInstanceOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigurationsConfigurationId = os.getV1ConfigurationsConfigurationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ConfigurationsConfigurationId = os.putV1ConfigurationsConfigurationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigurationsConfigurationIdRevisionsConfigurationRevision =
  os.getV1ConfigurationsConfigurationIdRevisionsConfigurationRevision.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1ConfigurationsConfigurationIdRevisions =
  os.getV1ConfigurationsConfigurationIdRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BrokersBrokerIdUsers = os.getV1BrokersBrokerIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BrokersBrokerIdPromote = os.postV1BrokersBrokerIdPromote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BrokersBrokerIdReboot = os.postV1BrokersBrokerIdReboot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
