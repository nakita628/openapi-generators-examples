import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { BridgeInfoSchema } from './components'

export const contract = {
  postConsumersGroupid: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}',
      tags: ['Consumers'],
      description:
        'Creates a consumer instance in the given consumer group. You can optionally specify a consumer name and supported configuration options. It returns a base URI which must be used to construct URLs for subsequent requests against this consumer instance.',
      successDescription: 'Consumer created successfully.',
    })
    .input(v.object({ groupid: v.string() })),
  postConsumersGroupidInstancesNamePositionsBeginning: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/positions/beginning',
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the first offset in one or more given topic partitions.',
      successStatus: 204,
      successDescription: 'Seek to the beginning performed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  postConsumersGroupidInstancesNamePositionsEnd: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/positions/end',
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the offset at the end of one or more of the given topic partitions.',
      successStatus: 204,
      successDescription: 'Seek to the end performed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  getConsumersGroupidInstancesNameSubscription: oc
    .route({
      method: 'GET',
      path: '/consumers/{groupid}/instances/{name}/subscription',
      tags: ['Consumers'],
      description: 'Retrieves a list of the topics to which the consumer is subscribed.',
      successDescription: 'List of subscribed topics and partitions.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  postConsumersGroupidInstancesNameSubscription: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/subscription',
      tags: ['Consumers'],
      description:
        'Subscribes a consumer to one or more topics. You can describe the topics to which the consumer will subscribe in a list (of `Topics` type) or as a `topic_pattern` field. Each call replaces the subscriptions for the subscriber.',
      successStatus: 204,
      successDescription: 'Consumer subscribed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  deleteConsumersGroupidInstancesNameSubscription: oc
    .route({
      method: 'DELETE',
      path: '/consumers/{groupid}/instances/{name}/subscription',
      tags: ['Consumers'],
      description: 'Unsubscribes a consumer from all topics.',
      successStatus: 204,
      successDescription: 'Consumer unsubscribed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  postConsumersGroupidInstancesNamePositions: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/positions',
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to fetch offsets from a particular offset the next time it fetches a set of records from a given topic partition. This overrides the default fetch behavior for consumers. You can specify one or more topic partitions.',
      successStatus: 204,
      successDescription: 'Seek performed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  postConsumersGroupidInstancesNameAssignments: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/assignments',
      tags: ['Consumers'],
      description: 'Assigns one or more topic partitions to a consumer.',
      successStatus: 204,
      successDescription: 'Partitions assigned successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  getTopics: oc.route({
    method: 'GET',
    path: '/topics',
    tags: ['Topics'],
    description: 'Retrieves a list of all topics.',
    successDescription: 'List of topics.',
  }),
  getTopicsTopicname: oc
    .route({
      method: 'GET',
      path: '/topics/{topicname}',
      tags: ['Topics'],
      description: 'Retrieves the metadata about a given topic.',
      successDescription: 'Topic metadata.',
    })
    .input(v.object({ topicname: v.string() })),
  postTopicsTopicname: oc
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
    ),
  postAdminTopics: oc.route({
    method: 'POST',
    path: '/admin/topics',
    tags: ['Topics'],
    description: 'Creates a topic with given name, partitions count, and replication factor.',
    successStatus: 201,
    successDescription: 'Created.',
  }),
  getConsumersGroupidInstancesNameRecords: oc
    .route({
      method: 'GET',
      path: '/consumers/{groupid}/instances/{name}/records',
      tags: ['Consumers'],
      description:
        'Retrieves records for a subscribed consumer, including message values, topics, and partitions. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      successDescription: 'Poll request executed successfully.',
    })
    .input(
      v.object({
        groupid: v.string(),
        name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        max_bytes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getTopicsTopicnamePartitions: oc
    .route({
      method: 'GET',
      path: '/topics/{topicname}/partitions',
      tags: ['Topics'],
      description: 'Retrieves a list of partitions for the topic.',
      successDescription: 'List of partitions.',
    })
    .input(v.object({ topicname: v.string() })),
  getTopicsTopicnamePartitionsPartitionid: oc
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
    ),
  postTopicsTopicnamePartitionsPartitionid: oc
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
    ),
  getTopicsTopicnamePartitionsPartitionidOffsets: oc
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
    ),
  deleteConsumersGroupidInstancesName: oc
    .route({
      method: 'DELETE',
      path: '/consumers/{groupid}/instances/{name}',
      tags: ['Consumers'],
      description:
        'Deletes a specified consumer instance. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      successStatus: 204,
      successDescription: 'Consumer removed successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  postConsumersGroupidInstancesNameOffsets: oc
    .route({
      method: 'POST',
      path: '/consumers/{groupid}/instances/{name}/offsets',
      tags: ['Consumers'],
      description:
        'Commits a list of consumer offsets. To commit offsets for all records fetched by the consumer, leave the request body empty.',
      successStatus: 204,
      successDescription: 'Commit made successfully.',
    })
    .input(v.object({ groupid: v.string(), name: v.string() })),
  getHealthy: oc.route({
    method: 'GET',
    path: '/healthy',
    description:
      'Check if the bridge is running. This does not necessarily imply that it is ready to accept requests.',
    successDescription: 'The bridge is healthy.',
  }),
  getReady: oc.route({
    method: 'GET',
    path: '/ready',
    description: 'Check if the bridge is ready and can accept requests.',
    successDescription: 'The bridge is ready.',
  }),
  getOpenapi: oc
    .route({
      method: 'GET',
      path: '/openapi',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
      successDescription: 'OpenAPI v3 specification in JSON format retrieved successfully.',
    })
    .output(v.string()),
  getOpenapiV3: oc
    .route({
      method: 'GET',
      path: '/openapi/v3',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
      successDescription: 'OpenAPI v3 specification in JSON format retrieved successfully.',
    })
    .output(v.string()),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    description: 'Retrieves the bridge metrics in Prometheus format.',
    successDescription: 'Metrics in Prometheus format retrieved successfully.',
  }),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Retrieves information about the HTTP Bridge instance, in JSON format.',
      successDescription: 'Information about HTTP Bridge instance.',
    })
    .output(BridgeInfoSchema),
}
