import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(AnchoreErrorCodeSchema).meta({ description: 'List of Error Code Descriptions' }))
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
  .output(z.array(FeedMetadataSchema))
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
  .input(z.object({ flush: z.stringbool().exactOptional(), sync: z.stringbool().exactOptional() }))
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
  .input(z.object({ feed: z.string(), enabled: z.stringbool() }))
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
  .input(z.object({ feed: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSystemFeedsFeedGroup = os
  .route({
    method: 'PUT',
    path: '/system/feeds/{feed}/{group}',
    tags: ['System'],
    description: 'Disable a specific group within a feed to not sync',
    successDescription: 'FeedInfo listing',
  })
  .input(z.object({ feed: z.string(), group: z.string(), enabled: z.stringbool() }))
  .output(z.array(FeedMetadataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSystemFeedsFeedGroup = os
  .route({
    method: 'DELETE',
    path: '/system/feeds/{feed}/{group}',
    tags: ['System'],
    description: 'Delete the group data and disable the group itself',
    successDescription: 'Successfully deleted',
  })
  .input(z.object({ feed: z.string(), group: z.string() }))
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
  .output(z.array(GateSpecSchema).meta({ description: 'List of Gate specifications' }))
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
  .input(z.object({ servicename: z.string() }))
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
  .input(z.object({ servicename: z.string(), hostid: z.string() }))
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
  .input(z.object({ servicename: z.string(), hostid: z.string() }))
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
    z.object({
      webhook_type: z.string(),
      notification_type: z
        .enum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'])
        .default('tag_update')
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
