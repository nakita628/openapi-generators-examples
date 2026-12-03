import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ topicname: v.string() }))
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
  .input(
    v.object({
      topicname: v.string(),
      async: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsTopicnamePartitions = os
  .route({
    method: 'GET',
    path: '/topics/{topicname}/partitions',
    tags: ['Topics'],
    description: 'Retrieves a list of partitions for the topic.',
    successDescription: 'List of partitions.',
  })
  .input(v.object({ topicname: v.string() }))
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
    v.object({
      topicname: v.string(),
      partitionid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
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
    v.object({
      topicname: v.string(),
      partitionid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      async: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      topicname: v.string(),
      partitionid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
