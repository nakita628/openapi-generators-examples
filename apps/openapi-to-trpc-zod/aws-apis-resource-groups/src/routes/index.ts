import { initTRPC } from '@trpc/server'
import { groupsRouter } from './groups'
import { deleteGroupRouter } from './delete-group'
import { getAccountSettingsRouter } from './get-account-settings'
import { getGroupRouter } from './get-group'
import { getGroupConfigurationRouter } from './get-group-configuration'
import { getGroupQueryRouter } from './get-group-query'
import { resourcesRouter } from './resources'
import { groupResourcesRouter } from './group-resources'
import { listGroupResourcesRouter } from './list-group-resources'
import { groupsListRouter } from './groups-list'
import { putGroupConfigurationRouter } from './put-group-configuration'
import { ungroupResourcesRouter } from './ungroup-resources'
import { updateAccountSettingsRouter } from './update-account-settings'
import { updateGroupRouter } from './update-group'
import { updateGroupQueryRouter } from './update-group-query'

const t = initTRPC.create()

export const appRouter = t.router({
  groups: groupsRouter,
  deleteGroup: deleteGroupRouter,
  getAccountSettings: getAccountSettingsRouter,
  getGroup: getGroupRouter,
  getGroupConfiguration: getGroupConfigurationRouter,
  getGroupQuery: getGroupQueryRouter,
  resources: resourcesRouter,
  groupResources: groupResourcesRouter,
  listGroupResources: listGroupResourcesRouter,
  groupsList: groupsListRouter,
  putGroupConfiguration: putGroupConfigurationRouter,
  ungroupResources: ungroupResourcesRouter,
  updateAccountSettings: updateAccountSettingsRouter,
  updateGroup: updateGroupRouter,
  updateGroupQuery: updateGroupQueryRouter,
})
