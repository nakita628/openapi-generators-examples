import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountSchema, AccountsSchema, AttachmentsSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/Accounts',
    tags: ['Accounting'],
    summary: 'Retrieves the full chart of accounts',
    successDescription: 'Success - return response of type Accounts array with 0 to n Account',
  })
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccounts = os
  .route({
    method: 'PUT',
    path: '/Accounts',
    tags: ['Accounting'],
    summary: 'Creates a new chart of accounts',
    successDescription:
      'Success - created new Account and return response of type Accounts array with new Account',
  })
  .input(AccountSchema)
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountID = os
  .route({
    method: 'GET',
    path: '/Accounts/{AccountID}',
    tags: ['Accounting'],
    summary: 'Retrieves a single chart of accounts by using a unique account Id',
    successDescription: 'Success - return response of type Accounts array with one Account',
  })
  .input(type({ AccountID: type('string.uuid') }))
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountID = os
  .route({
    method: 'POST',
    path: '/Accounts/{AccountID}',
    tags: ['Accounting'],
    summary: 'Updates a chart of accounts',
    successDescription:
      'Success - update existing Account and return response of type Accounts array with updated Account',
  })
  .input(type({ AccountID: type('string.uuid'), 'Accounts?': type(AccountSchema).array() }))
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountID = os
  .route({
    method: 'DELETE',
    path: '/Accounts/{AccountID}',
    tags: ['Accounting'],
    summary: 'Deletes a chart of accounts',
    successDescription:
      'Success - delete existing Account and return response of type Accounts array with deleted Account',
  })
  .input(type({ AccountID: type('string.uuid') }))
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIDAttachments = os
  .route({
    method: 'GET',
    path: '/Accounts/{AccountID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific accounts by using a unique account Id',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ AccountID: type('string.uuid') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/Accounts/{AccountID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific account using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Account as binary data',
  })
  .input(type({ AccountID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Accounts/{AccountID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves an attachment for a specific account by filename',
    successDescription: 'Success - return response of attachment for Account as binary data',
  })
  .input(type({ AccountID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Accounts/{AccountID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates attachment on a specific account by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ AccountID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Accounts/{AccountID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment on a specific account',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ AccountID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
