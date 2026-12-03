import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSwitchoverBlueGreenDeployment =
  os.getActionSwitchoverBlueGreenDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSwitchoverBlueGreenDeployment =
  os.postActionSwitchoverBlueGreenDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
