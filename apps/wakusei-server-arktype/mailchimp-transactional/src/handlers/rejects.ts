import { os } from '@orpc/server'
import {
  RejectsAddRequestSchema,
  RejectsAddResponseSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteResponseSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListResponseSchema,
  RejectsListSmsRequestSchema,
  RejectsListSmsResponseSchema,
  RejectsSmsRejectSchema,
} from '../components'

export const postRejectsAdd = os
  .route({
    method: 'POST',
    path: '/rejects/add',
    tags: ['Rejects'],
    summary: 'Add email to rejection blacklist',
    description:
      'Adds an email to your email rejection denylist. Addresses that you add manually will never expire and there is no reputation penalty for removing them from your denylist. Attempting to denylist an address that has been whitelisted will have no effect.',
    successDescription: 'Success',
  })
  .input(RejectsAddRequestSchema)
  .output(RejectsAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRejectsAddSms = os
  .route({
    method: 'POST',
    path: '/rejects/add-sms',
    tags: ['Rejects'],
    summary: 'Add phone number to SMS rejection denylist',
    description:
      'Adds a phone number to your SMS rejection denylist. Phone numbers that you add manually will never expire and there is no reputation penalty for removing them from your denylist.',
    successDescription: 'Success',
  })
  .input(RejectsAddSmsRequestSchema)
  .output(RejectsSmsRejectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRejectsList = os
  .route({
    method: 'POST',
    path: '/rejects/list',
    tags: ['Rejects'],
    summary: 'List rejection blacklist entries',
    description:
      'Retrieves your email rejection denylist. You can provide an email address to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
    successDescription: 'Success',
  })
  .input(RejectsListRequestSchema)
  .output(RejectsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRejectsListSms = os
  .route({
    method: 'POST',
    path: '/rejects/list-sms',
    tags: ['Rejects'],
    summary: 'List SMS rejection denylist entries',
    description:
      'Retrieves your SMS rejection denylist. You can provide a phone number to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
    successDescription: 'Success',
  })
  .input(RejectsListSmsRequestSchema)
  .output(RejectsListSmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRejectsDelete = os
  .route({
    method: 'POST',
    path: '/rejects/delete',
    tags: ['Rejects'],
    summary: 'Delete email from rejection blacklist',
    description:
      'Deletes an email rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
    successDescription: 'Success',
  })
  .input(RejectsDeleteRequestSchema)
  .output(RejectsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRejectsDeleteSms = os
  .route({
    method: 'POST',
    path: '/rejects/delete-sms',
    tags: ['Rejects'],
    summary: 'Delete phone number from SMS rejection denylist',
    description:
      'Deletes an SMS rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
    successDescription: 'Success',
  })
  .input(RejectsDeleteSmsRequestSchema)
  .output(RejectsSmsRejectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
