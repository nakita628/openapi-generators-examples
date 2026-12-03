import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSerialConsoleAccessStatus =
  os.getActionGetSerialConsoleAccessStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetSerialConsoleAccessStatus =
  os.postActionGetSerialConsoleAccessStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
