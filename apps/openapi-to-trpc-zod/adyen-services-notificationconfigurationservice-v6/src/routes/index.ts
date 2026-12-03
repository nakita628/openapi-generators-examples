import { initTRPC } from '@trpc/server'
import { createNotificationConfigurationRouter } from './create-notification-configuration'
import { deleteNotificationConfigurationsRouter } from './delete-notification-configurations'
import { getNotificationConfigurationRouter } from './get-notification-configuration'
import { getNotificationConfigurationListRouter } from './get-notification-configuration-list'
import { testNotificationConfigurationRouter } from './test-notification-configuration'
import { updateNotificationConfigurationRouter } from './update-notification-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  createNotificationConfiguration: createNotificationConfigurationRouter,
  deleteNotificationConfigurations: deleteNotificationConfigurationsRouter,
  getNotificationConfiguration: getNotificationConfigurationRouter,
  getNotificationConfigurationList: getNotificationConfigurationListRouter,
  testNotificationConfiguration: testNotificationConfigurationRouter,
  updateNotificationConfiguration: updateNotificationConfigurationRouter,
})
