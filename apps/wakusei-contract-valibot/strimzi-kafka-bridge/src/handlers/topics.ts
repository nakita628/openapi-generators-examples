import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTopics = os.getTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopicsTopicname = os.getTopicsTopicname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTopicsTopicname = os.postTopicsTopicname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopicsTopicnamePartitions = os.getTopicsTopicnamePartitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTopicsTopicnamePartitionsPartitionid =
  os.getTopicsTopicnamePartitionsPartitionid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTopicsTopicnamePartitionsPartitionid =
  os.postTopicsTopicnamePartitionsPartitionid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopicsTopicnamePartitionsPartitionidOffsets =
  os.getTopicsTopicnamePartitionsPartitionidOffsets.handler(async ({ input }) => { throw new Error('Not implemented') })
