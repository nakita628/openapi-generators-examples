import { os } from '@orpc/server'
import * as v from 'valibot'

export const postConsumersGroupid = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}',
    tags: ['Consumers'],
    description:
      'Creates a consumer instance in the given consumer group. You can optionally specify a consumer name and supported configuration options. It returns a base URI which must be used to construct URLs for subsequent requests against this consumer instance.',
    successDescription: 'Consumer created successfully.',
  })
  .input(v.object({ groupid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNamePositionsBeginning = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/positions/beginning',
    tags: ['Seek', 'Consumers'],
    description:
      'Configures a subscribed consumer to seek (and subsequently read from) the first offset in one or more given topic partitions.',
    successStatus: 204,
    successDescription: 'Seek to the beginning performed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNamePositionsEnd = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/positions/end',
    tags: ['Seek', 'Consumers'],
    description:
      'Configures a subscribed consumer to seek (and subsequently read from) the offset at the end of one or more of the given topic partitions.',
    successStatus: 204,
    successDescription: 'Seek to the end performed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConsumersGroupidInstancesNameSubscription = os
  .route({
    method: 'GET',
    path: '/consumers/{groupid}/instances/{name}/subscription',
    tags: ['Consumers'],
    description: 'Retrieves a list of the topics to which the consumer is subscribed.',
    successDescription: 'List of subscribed topics and partitions.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNameSubscription = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/subscription',
    tags: ['Consumers'],
    description:
      'Subscribes a consumer to one or more topics. You can describe the topics to which the consumer will subscribe in a list (of `Topics` type) or as a `topic_pattern` field. Each call replaces the subscriptions for the subscriber.',
    successStatus: 204,
    successDescription: 'Consumer subscribed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConsumersGroupidInstancesNameSubscription = os
  .route({
    method: 'DELETE',
    path: '/consumers/{groupid}/instances/{name}/subscription',
    tags: ['Consumers'],
    description: 'Unsubscribes a consumer from all topics.',
    successStatus: 204,
    successDescription: 'Consumer unsubscribed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNamePositions = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/positions',
    tags: ['Seek', 'Consumers'],
    description:
      'Configures a subscribed consumer to fetch offsets from a particular offset the next time it fetches a set of records from a given topic partition. This overrides the default fetch behavior for consumers. You can specify one or more topic partitions.',
    successStatus: 204,
    successDescription: 'Seek performed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNameAssignments = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/assignments',
    tags: ['Consumers'],
    description: 'Assigns one or more topic partitions to a consumer.',
    successStatus: 204,
    successDescription: 'Partitions assigned successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConsumersGroupidInstancesNameRecords = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConsumersGroupidInstancesName = os
  .route({
    method: 'DELETE',
    path: '/consumers/{groupid}/instances/{name}',
    tags: ['Consumers'],
    description:
      'Deletes a specified consumer instance. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
    successStatus: 204,
    successDescription: 'Consumer removed successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersGroupidInstancesNameOffsets = os
  .route({
    method: 'POST',
    path: '/consumers/{groupid}/instances/{name}/offsets',
    tags: ['Consumers'],
    description:
      'Commits a list of consumer offsets. To commit offsets for all records fetched by the consumer, leave the request body empty.',
    successStatus: 204,
    successDescription: 'Commit made successfully.',
  })
  .input(v.object({ groupid: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
