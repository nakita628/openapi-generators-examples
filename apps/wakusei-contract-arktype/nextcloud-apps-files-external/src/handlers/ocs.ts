import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOcsV2PhpAppsFilesExternalApiV1Mounts =
  os.getOcsV2PhpAppsFilesExternalApiV1Mounts.handler(async ({ input }) => { throw new Error('Not implemented') })
