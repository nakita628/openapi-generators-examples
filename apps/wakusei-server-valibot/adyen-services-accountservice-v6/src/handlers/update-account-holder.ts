import { os } from '@orpc/server'
import { UpdateAccountHolderRequestSchema, UpdateAccountHolderResponseSchema } from '../components'

export const postUpdateAccountHolder = os
  .route({
    method: 'POST',
    path: '/updateAccountHolder',
    tags: ['Account holders'],
    summary: 'Update an account holder',
    description:
      'Updates the `accountHolderDetails` and `processingTier` of an account holder, and adds bank accounts and shareholders.\n\nWhen updating `accountHolderDetails`, parameters that are not included in the request are left unchanged except for the following object:\n\n* `metadata`: Updating the metadata replaces the entire object. This means that to update an existing key-value pair, you must provide the changes, as well as other existing key-value pairs.\n\nWhen updating any field in the following objects, you must submit all the fields required for validation:\n\n * `address`\n\n* `fullPhoneNumber`\n\n* `bankAccountDetails.BankAccountDetail`\n\n* `businessDetails.shareholders.ShareholderContact`\n\n For example, to update the `address.postalCode`, you must also submit the `address.country`, `.city`, `.street`, `.postalCode`, and possibly `.stateOrProvince` so that the address can be validated.\n\nTo add a bank account or shareholder, provide the bank account or shareholder details without a `bankAccountUUID` or a `shareholderCode`.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UpdateAccountHolderRequestSchema)
  .output(UpdateAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
