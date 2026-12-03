import { oc } from '@orpc/contract'
import {
  CloseAccountHolderRequestSchema,
  CloseAccountHolderResponseSchema,
  CloseAccountRequestSchema,
  CloseAccountResponseSchema,
  CloseStoresRequestSchema,
  CreateAccountHolderRequestSchema,
  CreateAccountHolderResponseSchema,
  CreateAccountRequestSchema,
  CreateAccountResponseSchema,
  DeleteBankAccountRequestSchema,
  DeleteLegalArrangementRequestSchema,
  DeletePayoutMethodRequestSchema,
  DeleteShareholderRequestSchema,
  DeleteSignatoriesRequestSchema,
  GenericResponseSchema,
  GetAccountHolderRequestSchema,
  GetAccountHolderResponseSchema,
  GetAccountHolderStatusResponseSchema,
  GetTaxFormRequestSchema,
  GetTaxFormResponseSchema,
  GetUploadedDocumentsRequestSchema,
  GetUploadedDocumentsResponseSchema,
  PerformVerificationRequestSchema,
  SuspendAccountHolderRequestSchema,
  SuspendAccountHolderResponseSchema,
  UnSuspendAccountHolderRequestSchema,
  UnSuspendAccountHolderResponseSchema,
  UpdateAccountHolderRequestSchema,
  UpdateAccountHolderResponseSchema,
  UpdateAccountHolderStateRequestSchema,
  UpdateAccountRequestSchema,
  UpdateAccountResponseSchema,
  UploadDocumentRequestSchema,
} from './components'

export const contract = {
  postCheckAccountHolder: oc
    .route({
      method: 'POST',
      path: '/checkAccountHolder',
      tags: ['Verification'],
      summary: 'Trigger verification',
      description:
        'Triggers the verification of an account holder even if the checks are not yet required for the volume that they are currently processing.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PerformVerificationRequestSchema)
    .output(GenericResponseSchema),
  postCloseAccount: oc
    .route({
      method: 'POST',
      path: '/closeAccount',
      tags: ['Accounts'],
      summary: 'Close an account',
      description:
        'Closes an account. If an account is closed, you cannot process transactions, pay out its funds, or reopen it. If payments are made to a closed account, the payments are sent to your liable account.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CloseAccountRequestSchema)
    .output(CloseAccountResponseSchema),
  postCloseAccountHolder: oc
    .route({
      method: 'POST',
      path: '/closeAccountHolder',
      tags: ['Account holders'],
      summary: 'Close an account holder',
      description:
        "Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Closed**. This state is final. If an account holder is closed, you can't process transactions, pay out funds, or reopen it. If payments are made to an account of an account holder with a **Closed** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status), the payments are sent to your liable account.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CloseAccountHolderRequestSchema)
    .output(CloseAccountHolderResponseSchema),
  postCloseStores: oc
    .route({
      method: 'POST',
      path: '/closeStores',
      tags: ['Account holders'],
      summary: 'Close stores',
      description: 'Closes stores associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CloseStoresRequestSchema)
    .output(GenericResponseSchema),
  postCreateAccount: oc
    .route({
      method: 'POST',
      path: '/createAccount',
      tags: ['Accounts'],
      summary: 'Create an account',
      description:
        'Creates an account under an account holder. An account holder can have [multiple accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#create-additional-accounts).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateAccountRequestSchema)
    .output(CreateAccountResponseSchema),
  postCreateAccountHolder: oc
    .route({
      method: 'POST',
      path: '/createAccountHolder',
      tags: ['Account holders'],
      summary: 'Create an account holder',
      description:
        "Creates an account holder that [represents the sub-merchant's entity](https://docs.adyen.com/classic-platforms/account-structure#your-platform) in your platform. The details that you need to provide in the request depend on the sub-merchant's legal entity type. For more information, refer to [Account holder and accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateAccountHolderRequestSchema)
    .output(CreateAccountHolderResponseSchema),
  postDeleteBankAccounts: oc
    .route({
      method: 'POST',
      path: '/deleteBankAccounts',
      tags: ['Verification'],
      summary: 'Delete bank accounts',
      description: 'Deletes bank accounts associated with an account holder. ',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteBankAccountRequestSchema)
    .output(GenericResponseSchema),
  postDeleteLegalArrangements: oc
    .route({
      method: 'POST',
      path: '/deleteLegalArrangements',
      tags: ['Verification'],
      summary: 'Delete legal arrangements',
      description:
        'Deletes legal arrangements and/or legal arrangement entities associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteLegalArrangementRequestSchema)
    .output(GenericResponseSchema),
  postDeletePayoutMethods: oc
    .route({
      method: 'POST',
      path: '/deletePayoutMethods',
      tags: ['Verification'],
      summary: 'Delete payout methods',
      description: 'Deletes payout methods associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeletePayoutMethodRequestSchema)
    .output(GenericResponseSchema),
  postDeleteShareholders: oc
    .route({
      method: 'POST',
      path: '/deleteShareholders',
      tags: ['Verification'],
      summary: 'Delete shareholders',
      description: 'Deletes shareholders associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteShareholderRequestSchema)
    .output(GenericResponseSchema),
  postDeleteSignatories: oc
    .route({
      method: 'POST',
      path: '/deleteSignatories',
      tags: ['Verification'],
      summary: 'Delete signatories',
      description: 'Deletes signatories associated with an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DeleteSignatoriesRequestSchema)
    .output(GenericResponseSchema),
  postGetAccountHolder: oc
    .route({
      method: 'POST',
      path: '/getAccountHolder',
      tags: ['Account holders'],
      summary: 'Get an account holder',
      description: 'Returns the details of an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetAccountHolderRequestSchema)
    .output(GetAccountHolderResponseSchema),
  postGetTaxForm: oc
    .route({
      method: 'POST',
      path: '/getTaxForm',
      tags: ['Account holders'],
      summary: 'Get a tax form',
      description:
        'Generates a tax form for account holders operating in the US. For more information, refer to [Providing tax forms](https://docs.adyen.com/classic-platforms/tax-forms).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetTaxFormRequestSchema)
    .output(GetTaxFormResponseSchema),
  postGetUploadedDocuments: oc
    .route({
      method: 'POST',
      path: '/getUploadedDocuments',
      tags: ['Verification'],
      summary: 'Get documents',
      description:
        'Returns documents that were previously uploaded for an account holder. Adyen uses the documents during the [verification process](https://docs.adyen.com/classic-platforms/verification-process).\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetUploadedDocumentsRequestSchema)
    .output(GetUploadedDocumentsResponseSchema),
  postSuspendAccountHolder: oc
    .route({
      method: 'POST',
      path: '/suspendAccountHolder',
      tags: ['Account holders'],
      summary: 'Suspend an account holder',
      description:
        'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) to **Suspended**.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(SuspendAccountHolderRequestSchema)
    .output(SuspendAccountHolderResponseSchema),
  postUnSuspendAccountHolder: oc
    .route({
      method: 'POST',
      path: '/unSuspendAccountHolder',
      tags: ['Account holders'],
      summary: 'Unsuspend an account holder',
      description:
        'Changes the [status of an account holder](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#account-holder-statuses) from **Suspended** to **Inactive**. \nAccount holders can have a **Suspended** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status) if you suspend them through the [`/suspendAccountHolder`](https://docs.adyen.com/api-explorer/#/Account/v5/post/suspendAccountHolder) endpoint or if a verification deadline expires.\n\nYou can only unsuspend account holders if they do not have verification checks with a **FAILED** [`status`](https://docs.adyen.com/api-explorer/#/Account/latest/post/getAccountHolder__resParam_verification-accountHolder-checks-status).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UnSuspendAccountHolderRequestSchema)
    .output(UnSuspendAccountHolderResponseSchema),
  postUpdateAccount: oc
    .route({
      method: 'POST',
      path: '/updateAccount',
      tags: ['Accounts'],
      summary: 'Update an account',
      description: 'Updates the description or payout schedule of an account.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UpdateAccountRequestSchema)
    .output(UpdateAccountResponseSchema),
  postUpdateAccountHolder: oc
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
    .output(UpdateAccountHolderResponseSchema),
  postUpdateAccountHolderState: oc
    .route({
      method: 'POST',
      path: '/updateAccountHolderState',
      tags: ['Account holders'],
      summary: 'Update payout or processing state',
      description: 'Disables or enables the processing or payout state of an account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UpdateAccountHolderStateRequestSchema)
    .output(GetAccountHolderStatusResponseSchema),
  postUploadDocument: oc
    .route({
      method: 'POST',
      path: '/uploadDocument',
      tags: ['Verification'],
      summary: 'Upload a document',
      description:
        'Uploads a document for an account holder. Adyen uses the documents during the [verification process](https://docs.adyen.com/classic-platforms/verification-process).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(UploadDocumentRequestSchema)
    .output(UpdateAccountHolderResponseSchema),
}
