import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasKafkaName = os.getDbaasKafkaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasKafkaName = os.postDbaasKafkaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasKafkaName = os.putDbaasKafkaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasKafkaName = os.deleteDbaasKafkaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasKafkaNameSchemaRegistryAclConfig =
  os.postDbaasKafkaNameSchemaRegistryAclConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasKafkaServiceNameConnectPasswordReveal =
  os.getDbaasKafkaServiceNameConnectPasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasKafkaServiceNameUser = os.postDbaasKafkaServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasKafkaNameTopicAclConfig = os.postDbaasKafkaNameTopicAclConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclId =
  os.deleteDbaasKafkaNameSchemaRegistryAclConfigAclId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasKafkaServiceNameUserUsername =
  os.deleteDbaasKafkaServiceNameUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasKafkaServiceNameUserUsernamePasswordReveal =
  os.getDbaasKafkaServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasKafkaNameMaintenanceStart = os.putDbaasKafkaNameMaintenanceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasKafkaNameAclConfig = os.getDbaasKafkaNameAclConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDbaasKafkaServiceNameUserUsernamePasswordReset =
  os.putDbaasKafkaServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasKafkaNameTopicAclConfigAclId =
  os.deleteDbaasKafkaNameTopicAclConfigAclId.handler(async ({ input }) => { throw new Error('Not implemented') })
