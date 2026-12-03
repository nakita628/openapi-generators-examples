import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomFieldConfigsRetrieve = os.getCustomFieldConfigsRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomFieldConfigs = os.getCustomFieldConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
