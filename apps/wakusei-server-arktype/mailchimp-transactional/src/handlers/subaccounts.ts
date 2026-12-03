import { os } from '@orpc/server'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
} from '../components'

export const postSubaccountsList = os
  .route({
    method: 'POST',
    path: '/subaccounts/list',
    tags: ['Subaccounts'],
    summary: 'List subaccounts',
    description:
      'Get the list of subaccounts defined for the account, optionally filtered by a prefix. Returns up to a maximum of 1,000 subaccounts.',
    successDescription: 'Success',
  })
  .input(SubaccountsListRequestSchema)
  .output(SubaccountsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsAdd = os
  .route({
    method: 'POST',
    path: '/subaccounts/add',
    tags: ['Subaccounts'],
    summary: 'Add a new subaccount',
    description:
      'Create a new subaccount with the specified configuration. The subaccount can be used to organize and track sending for different customers or purposes.',
    successDescription: 'Success',
  })
  .input(SubaccountsAddRequestSchema)
  .output(SubaccountsSubaccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsInfo = os
  .route({
    method: 'POST',
    path: '/subaccounts/info',
    tags: ['Subaccounts'],
    summary: 'Get subaccount information',
    description:
      'Retrieve detailed information about a specific subaccount including sending statistics and configuration.',
    successDescription: 'Success',
  })
  .input(SubaccountsInfoRequestSchema)
  .output(SubaccountsInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsUpdate = os
  .route({
    method: 'POST',
    path: '/subaccounts/update',
    tags: ['Subaccounts'],
    summary: 'Update an existing subaccount',
    description:
      'Update the configuration of an existing subaccount including name, notes, and custom quota settings.',
    successDescription: 'Success',
  })
  .input(SubaccountsUpdateRequestSchema)
  .output(SubaccountsSubaccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsDelete = os
  .route({
    method: 'POST',
    path: '/subaccounts/delete',
    tags: ['Subaccounts'],
    summary: 'Delete a subaccount',
    description:
      'Delete an existing subaccount. Any email related to the subaccount will be saved, but stats will be removed and any future sending calls to this subaccount will fail.',
    successDescription: 'Success',
  })
  .input(SubaccountsDeleteRequestSchema)
  .output(SubaccountsSubaccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsPause = os
  .route({
    method: 'POST',
    path: '/subaccounts/pause',
    tags: ['Subaccounts'],
    summary: 'Pause a subaccount',
    description:
      "Pause a subaccount's sending. Any future emails delivered to this subaccount will be queued for a maximum of 3 days until the subaccount is resumed.",
    successDescription: 'Success',
  })
  .input(SubaccountsPauseRequestSchema)
  .output(SubaccountsSubaccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccountsResume = os
  .route({
    method: 'POST',
    path: '/subaccounts/resume',
    tags: ['Subaccounts'],
    summary: 'Resume a paused subaccount',
    description:
      "Resume a paused subaccount's sending. The subaccount will return to active status and queued emails will be processed.",
    successDescription: 'Success',
  })
  .input(SubaccountsResumeRequestSchema)
  .output(SubaccountsSubaccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
