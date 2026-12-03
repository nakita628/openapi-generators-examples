import { oc } from '@orpc/contract'
import {
  CreateNotificationConfigurationRequestSchema,
  DeleteNotificationConfigurationRequestSchema,
  EmptyRequestSchema,
  GenericResponseSchema,
  GetNotificationConfigurationListResponseSchema,
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
  UpdateNotificationConfigurationRequestSchema,
} from './components'

export const contract = {
  postCreateNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/createNotificationConfiguration',
      tags: ['General'],
      summary: 'Subscribe to notifications',
      description:
        'Creates a subscription to notifications informing you of events on your platform. After the subscription is created, the events specified in the configuration will be sent to the URL specified in the configuration. Subscriptions must be configured on a per-event basis (as opposed to, for example, a per-account holder basis), so all event notifications of a marketplace and of a given type will be sent to the same endpoint(s). A marketplace may have multiple endpoints if desired; an event notification may be sent to as many or as few different endpoints as configured.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema),
  postDeleteNotificationConfigurations: oc
    .route({
      method: 'POST',
      path: '/deleteNotificationConfigurations',
      tags: ['General'],
      summary: 'Delete a notification subscription configuration',
      description:
        'Deletes an existing notification subscription configuration. After the subscription is deleted, no further event notifications will be sent to the URL defined in the subscription.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteNotificationConfigurationRequestSchema)
    .output(GenericResponseSchema),
  postGetNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/getNotificationConfiguration',
      tags: ['General'],
      summary: 'Get a notification subscription configuration',
      description: 'Returns the details of the configuration of a notification subscription.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema),
  postGetNotificationConfigurationList: oc
    .route({
      method: 'POST',
      path: '/getNotificationConfigurationList',
      tags: ['General'],
      summary: 'Get a list of notification subscription configurations',
      description:
        'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(EmptyRequestSchema)
    .output(GetNotificationConfigurationListResponseSchema),
  postTestNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/testNotificationConfiguration',
      tags: ['General'],
      summary: 'Test a notification configuration',
      description:
        'Tests an existing notification subscription configuration. For each event type specified, a test notification will be generated and sent to the URL configured in the subscription specified.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TestNotificationConfigurationRequestSchema)
    .output(TestNotificationConfigurationResponseSchema),
  postUpdateNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateNotificationConfiguration',
      tags: ['General'],
      summary: 'Update a notification subscription configuration',
      description:
        'Updates an existing notification subscription configuration. If you are updating the event types, you must provide all event types, otherwise the previous event type configuration will be overwritten.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UpdateNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema),
}
