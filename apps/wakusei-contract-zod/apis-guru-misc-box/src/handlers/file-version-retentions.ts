import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFileVersionRetentions = os.getFileVersionRetentions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileVersionRetentionsFileVersionRetentionId =
  os.getFileVersionRetentionsFileVersionRetentionId.handler(async ({ input }) => { throw new Error('Not implemented') })
