import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOcsV2PhpAppsProfileApiV1ResourcesUserId =
  os.getOcsV2PhpAppsProfileApiV1ResourcesUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
