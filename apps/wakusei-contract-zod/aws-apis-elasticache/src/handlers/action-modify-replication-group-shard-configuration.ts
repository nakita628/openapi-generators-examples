import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyReplicationGroupShardConfiguration =
  os.getActionModifyReplicationGroupShardConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyReplicationGroupShardConfiguration =
  os.postActionModifyReplicationGroupShardConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
