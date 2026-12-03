import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnchoreErrorCodeSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  ServiceListSchema,
  SystemStatusResponseSchema,
} from '../components'

export const getSystem = os
  .route({
    method: 'GET',
    path: '/system',
    tags: ['System'],
    summary: 'System status',
    description: 'Get the system status including queue lengths',
    successDescription: 'Status listing',
  })
  .output(SystemStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemErrorCodes = os
  .route({
    method: 'GET',
    path: '/system/error_codes',
    tags: ['System'],
    summary: 'Describe anchore engine error codes.',
    description: 'Describe anchore engine error codes.',
    successDescription: 'Error Codes Description',
  })
  .output(v.pipe(v.array(AnchoreErrorCodeSchema), v.description('List of Error Code Descriptions')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemFeeds = os
  .route({
    method: 'GET',
    path: '/system/feeds',
    tags: ['System'],
    summary: 'list feeds operations and information',
    description:
      'Return a list of feed and their groups along with update and record count information. This data reflects the state of the policy engine, not the upstream feed service itself.',
    successDescription: 'success',
  })
  .output(v.array(FeedMetadataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemFeeds = os
  .route({
    method: 'POST',
    path: '/system/feeds',
    tags: ['System'],
    summary: 'trigger feeds operations',
    description:
      'Execute a synchronous feed sync operation. The response will block until complete, then return the result summary.',
    successDescription: 'Feeds operation success',
  })
  .input(
    v.object({
      flush: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sync: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(FeedSyncResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemFeedsFeed = os
  .route({
    method: 'PUT',
    path: '/system/feeds/{feed}',
    tags: ['System'],
    description: 'Disable the feed so that it does not sync on subsequent sync operations',
    successDescription: 'FeedInfo',
  })
  .input(
    v.object({
      feed: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(FeedMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSystemFeedsFeed = os
  .route({
    method: 'DELETE',
    path: '/system/feeds/{feed}',
    tags: ['System'],
    description: 'Delete the groups and data for the feed and disable the feed itself',
    successDescription: 'Successfully deleted',
  })
  .input(v.object({ feed: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemFeedsFeedGroup = os
  .route({
    method: 'PUT',
    path: '/system/feeds/{feed}/{group}',
    tags: ['System'],
    description: 'Disable a specific group within a feed to not sync',
    successDescription: 'FeedInfo listing',
  })
  .input(
    v.object({
      feed: v.string(),
      group: v.string(),
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.array(FeedMetadataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSystemFeedsFeedGroup = os
  .route({
    method: 'DELETE',
    path: '/system/feeds/{feed}/{group}',
    tags: ['System'],
    description: 'Delete the group data and disable the group itself',
    successDescription: 'Successfully deleted',
  })
  .input(v.object({ feed: v.string(), group: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemPolicySpec = os
  .route({
    method: 'GET',
    path: '/system/policy_spec',
    tags: ['System'],
    summary: 'Describe the policy language spec implemented by this service.',
    description: 'Get the policy language spec for this service',
    successDescription: 'Policy Language Description',
  })
  .output(v.pipe(v.array(GateSpecSchema), v.description('List of Gate specifications')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemServices = os
  .route({
    method: 'GET',
    path: '/system/services',
    tags: ['System'],
    summary: 'List system services',
    successDescription: 'Service listing',
  })
  .output(ServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemServicesServicename = os
  .route({
    method: 'GET',
    path: '/system/services/{servicename}',
    tags: ['System'],
    summary: 'Get a service configuration and state',
    successDescription: 'Service Info',
  })
  .input(v.object({ servicename: v.string() }))
  .output(ServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemServicesServicenameHostid = os
  .route({
    method: 'GET',
    path: '/system/services/{servicename}/{hostid}',
    tags: ['System'],
    summary: 'Get service config for a specific host',
    successDescription: 'Listing of registered services',
  })
  .input(v.object({ servicename: v.string(), hostid: v.string() }))
  .output(ServiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSystemServicesServicenameHostid = os
  .route({
    method: 'DELETE',
    path: '/system/services/{servicename}/{hostid}',
    tags: ['System'],
    summary: 'Delete the service config',
    successDescription: 'Delete success',
  })
  .input(v.object({ servicename: v.string(), hostid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemWebhooksWebhookTypeTest = os
  .route({
    method: 'POST',
    path: '/system/webhooks/{webhook_type}/test',
    tags: ['System'],
    summary: 'Adds the capabilities to test a webhook delivery for the given notification type',
    description:
      'Loads the Webhook configuration for webhook_type, and sends the notification out as a test',
    successDescription:
      'The Webhook was sent successfully. Schemas may be found under Models (PolicyEvalNotification, TagUpdateNotification, VulnUpdateNotification, AnalysisUpdateNotification)',
  })
  .input(
    v.object({
      webhook_type: v.string(),
      notification_type: v.optional(
        v.optional(
          v.picklist(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval']),
          'tag_update',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
