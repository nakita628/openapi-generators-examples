import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  GetAllActionsResponseSchema,
  KeySchema,
} from '../components'

export const getActions = os
  .route({
    method: 'GET',
    path: '/actions',
    tags: ['actions'],
    summary: 'Get all actions for the user',
    successDescription: 'Successful operation',
  })
  .output(GetAllActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActions = os
  .route({
    method: 'POST',
    path: '/actions',
    tags: ['actions'],
    summary: 'Add an action',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    v.union([
      AddActionCombineRequestSchema,
      AddActionSmsRequestSchema,
      AddActionWebhookRequestSchema,
      AddActionDaemonRequestSchema,
      AddActionSendRequestSchema,
      AddActionForwardRequestSchema,
      AddActionForwardRequestSchema,
      AddActionReplyRequestSchema,
      AddActionReplyAllRequestSchema,
      AddActionAliasRequestSchema,
    ]),
  )
  .output(AddActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsAction = os
  .route({
    method: 'PUT',
    path: '/actions/{action}',
    tags: ['actions'],
    summary: 'Update an action key',
    successDescription: 'Successful update operation',
  })
  .input(v.object({ action: v.string() }))
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionsAction = os
  .route({
    method: 'DELETE',
    path: '/actions/{action}',
    tags: ['actions'],
    summary: 'Delete an action',
    successStatus: 204,
    successDescription: 'Successful delete operation',
  })
  .input(v.object({ action: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
