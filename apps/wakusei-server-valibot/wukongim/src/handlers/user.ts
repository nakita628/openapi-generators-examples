import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeviceQuitRequestSchema,
  OnlineStatusResponseSchema,
  SuccessResponseSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
  UpdateTokenRequestSchema,
} from '../components'

export const postUserToken = os
  .route({
    method: 'POST',
    path: '/user/token',
    tags: ['User'],
    summary: 'Update User Token',
    description: 'Update authentication token for a user',
    successDescription: 'Token updated successfully',
  })
  .input(UpdateTokenRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserDeviceQuit = os
  .route({
    method: 'POST',
    path: '/user/device_quit',
    tags: ['User'],
    summary: 'Force Device Quit',
    description: 'Force a user device to quit/disconnect',
    successDescription: 'Device quit successfully',
  })
  .input(DeviceQuitRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOnlinestatus = os
  .route({
    method: 'POST',
    path: '/user/onlinestatus',
    tags: ['User'],
    summary: 'Get User Online Status',
    description: 'Get online status for multiple users',
    successDescription: 'User online status',
  })
  .input(v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })))
  .output(v.array(OnlineStatusResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSystemuids = os
  .route({
    method: 'GET',
    path: '/user/systemuids',
    tags: ['User'],
    summary: 'Get System UIDs',
    description: 'Get list of system user IDs',
    successDescription: 'List of system UIDs',
  })
  .output(v.pipe(v.array(v.string()), v.metadata({ examples: [['system', 'admin', 'bot']] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSystemuidsAdd = os
  .route({
    method: 'POST',
    path: '/user/systemuids_add',
    tags: ['User'],
    summary: 'Add System UIDs',
    description: 'Add users to system UID list',
    successDescription: 'System UIDs added successfully',
  })
  .input(SystemUidsRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSystemuidsRemove = os
  .route({
    method: 'POST',
    path: '/user/systemuids_remove',
    tags: ['User'],
    summary: 'Remove System UIDs',
    description: 'Remove users from system UID list',
    successDescription: 'System UIDs removed successfully',
  })
  .input(SystemUidsRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSystemuidsAddToCache = os
  .route({
    method: 'POST',
    path: '/user/systemuids_add_to_cache',
    tags: ['User'],
    summary: 'Add System UIDs to Cache',
    description: 'Add system UIDs to cache only (internal use)',
    successDescription: 'System UIDs added to cache successfully',
  })
  .input(SystemUidsRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSystemuidsRemoveFromCache = os
  .route({
    method: 'POST',
    path: '/user/systemuids_remove_from_cache',
    tags: ['User'],
    summary: 'Remove System UIDs from Cache',
    description: 'Remove system UIDs from cache only (internal use)',
    successDescription: 'System UIDs removed from cache successfully',
  })
  .input(SystemUidsRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUpdatePluginNo = os
  .route({
    method: 'POST',
    path: '/user/update_plugin_no',
    tags: ['User'],
    summary: 'Update Plugin Number',
    description: 'Update plugin number for a user',
    successDescription: 'Plugin number updated successfully',
  })
  .input(UpdatePluginNoRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
