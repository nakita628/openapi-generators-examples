import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteEnvironmentConfiguration =
  os.getActionDeleteEnvironmentConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteEnvironmentConfiguration =
  os.postActionDeleteEnvironmentConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
