import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetSecurityTokenServicePreferences =
  os.getActionSetSecurityTokenServicePreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetSecurityTokenServicePreferences =
  os.postActionSetSecurityTokenServicePreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
