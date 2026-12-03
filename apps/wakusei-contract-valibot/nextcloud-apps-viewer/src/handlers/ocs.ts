import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putOcsV2PhpAppsViewerApiV1ConfigKey = os.putOcsV2PhpAppsViewerApiV1ConfigKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
