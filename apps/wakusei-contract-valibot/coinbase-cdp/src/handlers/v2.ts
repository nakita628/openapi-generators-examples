import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Accounts = os.getV2Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Accounts = os.postV2Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AccountsAccountId = os.getV2AccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AccountsAccountIdPolicy = os.getV2AccountsAccountIdPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2AccountsAccountIdPolicy = os.putV2AccountsAccountIdPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2AccountsAccountIdPolicy = os.deleteV2AccountsAccountIdPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AccountsAccountIdBalances = os.getV2AccountsAccountIdBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AccountsAccountIdBalancesAsset = os.getV2AccountsAccountIdBalancesAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Customers = os.getV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Customers = os.postV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersRequirements = os.getV2CustomersRequirements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerId = os.getV2CustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2CustomersCustomerId = os.putV2CustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerId = os.deleteV2CustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DepositDestinations = os.getV2DepositDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DepositDestinations = os.postV2DepositDestinations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DepositDestinationsDepositDestinationId =
  os.getV2DepositDestinationsDepositDestinationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Transfers = os.getV2Transfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Transfers = os.postV2Transfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TransfersTransferId = os.getV2TransfersTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TransfersTransferIdExecute = os.postV2TransfersTransferIdExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TransfersTransferIdTravelRule = os.postV2TransfersTransferIdTravelRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentSessions = os.getV2PaymentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessions = os.postV2PaymentSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionId = os.getV2PaymentSessionsPaymentSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentSessionsPaymentSessionIdCancel =
  os.postV2PaymentSessionsPaymentSessionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions =
  os.getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet =
  os.postV2PaymentSessionsPaymentSessionIdAuthorizationsWallet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdAuthorizationsX402 =
  os.postV2PaymentSessionsPaymentSessionIdAuthorizationsX402.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase =
  os.postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate =
  os.postV2PaymentSessionsPaymentSessionIdAuthorizationsMandate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdAuthorizations =
  os.getV2PaymentSessionsPaymentSessionIdAuthorizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId =
  os.getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV2PaymentSessionsPaymentSessionIdCaptures =
  os.getV2PaymentSessionsPaymentSessionIdCaptures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdCaptures =
  os.postV2PaymentSessionsPaymentSessionIdCaptures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdCapturesCaptureId =
  os.getV2PaymentSessionsPaymentSessionIdCapturesCaptureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdVoids =
  os.getV2PaymentSessionsPaymentSessionIdVoids.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdVoids =
  os.postV2PaymentSessionsPaymentSessionIdVoids.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdVoidsVoidId =
  os.getV2PaymentSessionsPaymentSessionIdVoidsVoidId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdRefunds =
  os.getV2PaymentSessionsPaymentSessionIdRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentSessionsPaymentSessionIdRefunds =
  os.postV2PaymentSessionsPaymentSessionIdRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentSessionsPaymentSessionIdRefundsRefundId =
  os.getV2PaymentSessionsPaymentSessionIdRefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Mandates = os.getV2Mandates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Mandates = os.postV2Mandates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MandatesMandateId = os.getV2MandatesMandateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2MandatesMandateIdCancel = os.postV2MandatesMandateIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2MandatesMandateIdRevocations = os.getV2MandatesMandateIdRevocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2MandatesMandateIdRevocationsRevocationId =
  os.getV2MandatesMandateIdRevocationsRevocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2MandatesMandateIdRevocationsWallet =
  os.postV2MandatesMandateIdRevocationsWallet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MandatesMandateIdRevocationsWalletOptions =
  os.getV2MandatesMandateIdRevocationsWalletOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MandatesMandateIdApprovals = os.getV2MandatesMandateIdApprovals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2MandatesMandateIdApprovalsApprovalId =
  os.getV2MandatesMandateIdApprovalsApprovalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2MandatesMandateIdApprovalsWallet =
  os.postV2MandatesMandateIdApprovalsWallet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MandatesMandateIdApprovalsWalletOptions =
  os.getV2MandatesMandateIdApprovalsWalletOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2AcceptanceTopUpLinks = os.postV2AcceptanceTopUpLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Disbursements = os.getV2Disbursements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Disbursements = os.postV2Disbursements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DisbursementsDisbursementId = os.getV2DisbursementsDisbursementId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EndUsers = os.getV2EndUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EndUsers = os.postV2EndUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EndUsersAuthValidateToken = os.postV2EndUsersAuthValidateToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EndUsersUserId = os.getV2EndUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EndUsersLookup = os.getV2EndUsersLookup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EndUsersUserIdEvm = os.postV2EndUsersUserIdEvm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EndUsersUserIdEvmSmartAccount = os.postV2EndUsersUserIdEvmSmartAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EndUsersUserIdSolana = os.postV2EndUsersUserIdSolana.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EndUsersImport = os.postV2EndUsersImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEvmBorrowProducts =
  os.getV2EmbeddedWalletApiEvmBorrowProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId =
  os.getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions =
  os.getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEndUsersUserIdDelegation =
  os.getV2EmbeddedWalletApiEndUsersUserIdDelegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2EmbeddedWalletApiEndUsersUserIdDelegation =
  os.deleteV2EmbeddedWalletApiEndUsersUserIdDelegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke =
  os.postV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation =
  os.getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation =
  os.postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation =
  os.deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke =
  os.postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash =
  os.getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions =
  os.getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw =
  os.postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage =
  os.postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction =
  os.postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment =
  os.postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction =
  os.postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset =
  os.postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmAccounts = os.getV2EvmAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccounts = os.postV2EvmAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmAccountsAddress = os.getV2EvmAccountsAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2EvmAccountsAddress = os.putV2EvmAccountsAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmAccountsByNameName = os.getV2EvmAccountsByNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmAccountsAddressSendTransaction =
  os.postV2EvmAccountsAddressSendTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressSignTransaction =
  os.postV2EvmAccountsAddressSignTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressSign = os.postV2EvmAccountsAddressSign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmAccountsAddressSignMessage = os.postV2EvmAccountsAddressSignMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmAccountsAddressSignTypedData =
  os.postV2EvmAccountsAddressSignTypedData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressEip7702Delegation =
  os.postV2EvmAccountsAddressEip7702Delegation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmEip7702DelegationOperationsDelegationOperationId =
  os.getV2EvmEip7702DelegationOperationsDelegationOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmSmartAccounts = os.getV2EvmSmartAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccounts = os.postV2EvmSmartAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmSmartAccountsByNameName = os.getV2EvmSmartAccountsByNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmAccountsImport = os.postV2EvmAccountsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressExport = os.postV2EvmAccountsAddressExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmAccountsExportByNameName = os.postV2EvmAccountsExportByNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EvmSmartAccountsAddress = os.getV2EvmSmartAccountsAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2EvmSmartAccountsAddress = os.putV2EvmSmartAccountsAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmSmartAccountsAddressUserOperations =
  os.postV2EvmSmartAccountsAddressUserOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend =
  os.postV2EvmSmartAccountsAddressUserOperationsPrepareAndSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmSmartAccountsAddressUserOperationsUserOpHash =
  os.getV2EvmSmartAccountsAddressUserOperationsUserOpHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend =
  os.postV2EvmSmartAccountsAddressUserOperationsUserOpHashSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccountsAddressSpendPermissions =
  os.postV2EvmSmartAccountsAddressSpendPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmSmartAccountsAddressSpendPermissionsList =
  os.getV2EvmSmartAccountsAddressSpendPermissionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccountsAddressSpendPermissionsRevoke =
  os.postV2EvmSmartAccountsAddressSpendPermissionsRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LendVaults = os.getV2LendVaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LendVaultsVaultId = os.getV2LendVaultsVaultId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LendPositions = os.getV2LendPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressLendRedeemFees =
  os.postV2EvmAccountsAddressLendRedeemFees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSmartAccountsAddressLendRedeemFees =
  os.postV2EvmSmartAccountsAddressLendRedeemFees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressLendDeposit = os.postV2EvmAccountsAddressLendDeposit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmSmartAccountsAddressLendDeposit =
  os.postV2EvmSmartAccountsAddressLendDeposit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmAccountsAddressLendWithdraw = os.postV2EvmAccountsAddressLendWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmSmartAccountsAddressLendWithdraw =
  os.postV2EvmSmartAccountsAddressLendWithdraw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmSwapsQuote = os.getV2EvmSwapsQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EvmSwaps = os.postV2EvmSwaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EvmTokenBalancesNetworkAddress = os.getV2EvmTokenBalancesNetworkAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EvmFaucet = os.postV2EvmFaucet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PolicyEnginePolicies = os.getV2PolicyEnginePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PolicyEnginePolicies = os.postV2PolicyEnginePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PolicyEngineSimulate = os.postV2PolicyEngineSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PolicyEnginePoliciesPolicyId = os.getV2PolicyEnginePoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2PolicyEnginePoliciesPolicyId = os.putV2PolicyEnginePoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2PolicyEnginePoliciesPolicyId = os.deleteV2PolicyEnginePoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PolicyEnginePoliciesPolicyIdPause =
  os.postV2PolicyEnginePoliciesPolicyIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PolicyEnginePoliciesPolicyIdResume =
  os.postV2PolicyEnginePoliciesPolicyIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SolanaAccounts = os.getV2SolanaAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SolanaAccounts = os.postV2SolanaAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SolanaAccountsAddress = os.getV2SolanaAccountsAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2SolanaAccountsAddress = os.putV2SolanaAccountsAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SolanaAccountsByNameName = os.getV2SolanaAccountsByNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SolanaAccountsImport = os.postV2SolanaAccountsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SolanaAccountsAddressExport = os.postV2SolanaAccountsAddressExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SolanaAccountsExportByNameName = os.postV2SolanaAccountsExportByNameName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SolanaAccountsAddressSignTransaction =
  os.postV2SolanaAccountsAddressSignTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SolanaAccountsAddressSignMessage =
  os.postV2SolanaAccountsAddressSignMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SolanaAccountsSendTransaction = os.postV2SolanaAccountsSendTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SolanaFaucet = os.postV2SolanaFaucet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SolanaTokenBalancesNetworkAddress =
  os.getV2SolanaTokenBalancesNetworkAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DataQueryRun = os.postV2DataQueryRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataQueryGrammar = os.getV2DataQueryGrammar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataQuerySchema = os.getV2DataQuerySchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataEvmTokenOwnershipNetworkAddress =
  os.getV2DataEvmTokenOwnershipNetworkAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataEvmTokenBalancesNetworkAddress =
  os.getV2DataEvmTokenBalancesNetworkAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptions = os.getV2DataWebhooksSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DataWebhooksSubscriptions = os.postV2DataWebhooksSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DataWebhooksSubscriptionsSubscriptionId =
  os.getV2DataWebhooksSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2DataWebhooksSubscriptionsSubscriptionId =
  os.putV2DataWebhooksSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2DataWebhooksSubscriptionsSubscriptionId =
  os.deleteV2DataWebhooksSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptionsSubscriptionIdEvents =
  os.getV2DataWebhooksSubscriptionsSubscriptionIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptionsSubscriptionIdMatches =
  os.getV2DataWebhooksSubscriptionsSubscriptionIdMatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId =
  os.getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries =
  os.getV2DataWebhooksSubscriptionsSubscriptionIdDeliveries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId =
  os.getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2X402Verify = os.postV2X402Verify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2X402Settle = os.postV2X402Settle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2X402Supported = os.getV2X402Supported.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2X402DiscoveryResources = os.getV2X402DiscoveryResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2X402DiscoveryMerchant = os.getV2X402DiscoveryMerchant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2X402DiscoverySearch = os.getV2X402DiscoverySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2X402DiscoveryMcp = os.postV2X402DiscoveryMcp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2X402DiscoveryBundles = os.getV2X402DiscoveryBundles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2X402DiscoveryBundlesBundleSlug = os.getV2X402DiscoveryBundlesBundleSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2X402Validate = os.postV2X402Validate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampVerifications = os.postV2OnrampVerifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OnrampVerificationsVerificationIdSubmit =
  os.postV2OnrampVerificationsVerificationIdSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampOrders = os.postV2OnrampOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OnrampOrdersOrderId = os.getV2OnrampOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampSessions = os.postV2OnrampSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampMobileSessionsChallenges = os.postV2OnrampMobileSessionsChallenges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OnrampMobileSessions = os.postV2OnrampMobileSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OnrampMobileAttestationChallenges =
  os.postV2OnrampMobileAttestationChallenges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampMobileAttestationRegistrations =
  os.postV2OnrampMobileAttestationRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampLimits = os.postV2OnrampLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnrampLimitsUpgrade = os.postV2OnrampLimitsUpgrade.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentMethods = os.getV2PaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentMethodsPaymentMethodId = os.getV2PaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
