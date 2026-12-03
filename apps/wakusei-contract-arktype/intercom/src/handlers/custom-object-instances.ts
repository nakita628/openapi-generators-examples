import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomObjectInstancesCustomObjectTypeIdentifier =
  os.getCustomObjectInstancesCustomObjectTypeIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomObjectInstancesCustomObjectTypeIdentifier =
  os.postCustomObjectInstancesCustomObjectTypeIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomObjectInstancesCustomObjectTypeIdentifier =
  os.deleteCustomObjectInstancesCustomObjectTypeIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId =
  os.getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId =
  os.deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
