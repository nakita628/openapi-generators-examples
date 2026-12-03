import { os } from '@orpc/server'
import * as z from 'zod'

export const getTopics = os
  .route({
    method: 'GET',
    path: '/topics',
    tags: ['Topics'],
    description: 'Retrieves a list of all topics.',
    successDescription: 'List of topics.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsTopicname = os
  .route({
    method: 'GET',
    path: '/topics/{topicname}',
    tags: ['Topics'],
    description: 'Retrieves the metadata about a given topic.',
    successDescription: 'Topic metadata.',
  })
  .input(z.object({ topicname: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTopicsTopicname = os
  .route({
    method: 'POST',
    path: '/topics/{topicname}',
    tags: ['Topics', 'Producer'],
    description:
      'Sends one or more records to a given topic, optionally specifying a partition, key, or both.',
    successDescription:
      'Records sent. The response is returned with this status code even if some records failed to be delivered. Check each entry in the offsets array: a delivered record has partition and offset properties, and a record that failed to be delivered has error_code and message properties.',
  })
  .input(z.object({ topicname: z.string(), async: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsTopicnamePartitions = os
  .route({
    method: 'GET',
    path: '/topics/{topicname}/partitions',
    tags: ['Topics'],
    description: 'Retrieves a list of partitions for the topic.',
    successDescription: 'List of partitions.',
  })
  .input(z.object({ topicname: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsTopicnamePartitionsPartitionid = os
  .route({
    method: 'GET',
    path: '/topics/{topicname}/partitions/{partitionid}',
    tags: ['Topics'],
    description: 'Retrieves partition metadata for the topic partition.',
    successDescription: 'Partition metadata.',
  })
  .input(
    z.object({
      topicname: z.string(),
      partitionid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTopicsTopicnamePartitionsPartitionid = os
  .route({
    method: 'POST',
    path: '/topics/{topicname}/partitions/{partitionid}',
    tags: ['Topics', 'Producer'],
    description:
      'Sends one or more records to a given topic partition, optionally specifying a key.',
    successDescription:
      'Records sent. The response is returned with this status code even if some records failed to be delivered. Check each entry in the offsets array: a delivered record has partition and offset properties, and a record that failed to be delivered has error_code and message properties.',
  })
  .input(
    z.object({
      topicname: z.string(),
      partitionid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      async: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsTopicnamePartitionsPartitionidOffsets = os
  .route({
    method: 'GET',
    path: '/topics/{topicname}/partitions/{partitionid}/offsets',
    tags: ['Topics'],
    description: 'Retrieves a summary of the offsets for the topic partition.',
    successDescription: 'A summary of the offsets of the topic partition.',
  })
  .input(
    z.object({
      topicname: z.string(),
      partitionid: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
