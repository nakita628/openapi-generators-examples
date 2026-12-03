import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionValidateConfigurationSettings =
  os.getActionValidateConfigurationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionValidateConfigurationSettings =
  os.postActionValidateConfigurationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
