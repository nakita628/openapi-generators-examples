import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackupKv = os.getBackupKv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupMetadata = os.getBackupMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupShardsShardID = os.getBackupShardsShardID.handler(async ({ input }) => { throw new Error('Not implemented') })
