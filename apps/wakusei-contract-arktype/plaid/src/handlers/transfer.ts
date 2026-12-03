import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransferGet = os.postTransferGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRecurringGet = os.postTransferRecurringGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferAuthorizationCreate = os.postTransferAuthorizationCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferAuthorizationCancel = os.postTransferAuthorizationCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferBalanceGet = os.postTransferBalanceGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferCapabilitiesGet = os.postTransferCapabilitiesGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferConfigurationGet = os.postTransferConfigurationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferLedgerGet = os.postTransferLedgerGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferLedgerDistribute = os.postTransferLedgerDistribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferLedgerDeposit = os.postTransferLedgerDeposit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferLedgerWithdraw = os.postTransferLedgerWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferOriginatorFundingAccountUpdate =
  os.postTransferOriginatorFundingAccountUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferOriginatorFundingAccountCreate =
  os.postTransferOriginatorFundingAccountCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferMetricsGet = os.postTransferMetricsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferCreate = os.postTransferCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRecurringCreate = os.postTransferRecurringCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferList = os.postTransferList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRecurringList = os.postTransferRecurringList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferCancel = os.postTransferCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRecurringCancel = os.postTransferRecurringCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferEventList = os.postTransferEventList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferLedgerEventList = os.postTransferLedgerEventList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferEventSync = os.postTransferEventSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferSweepGet = os.postTransferSweepGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferSweepList = os.postTransferSweepList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferMigrateAccount = os.postTransferMigrateAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferIntentCreate = os.postTransferIntentCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferIntentGet = os.postTransferIntentGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRepaymentList = os.postTransferRepaymentList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferRepaymentReturnList = os.postTransferRepaymentReturnList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferPlatformRequirementSubmit =
  os.postTransferPlatformRequirementSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferOriginatorCreate = os.postTransferOriginatorCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferQuestionnaireCreate = os.postTransferQuestionnaireCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferDiligenceSubmit = os.postTransferDiligenceSubmit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferDiligenceDocumentUpload = os.postTransferDiligenceDocumentUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferOriginatorGet = os.postTransferOriginatorGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferOriginatorList = os.postTransferOriginatorList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferRefundCreate = os.postTransferRefundCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferReturnRecover = os.postTransferReturnRecover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferRefundGet = os.postTransferRefundGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferRefundCancel = os.postTransferRefundCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransferPlatformOriginatorCreate = os.postTransferPlatformOriginatorCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransferPlatformPersonCreate = os.postTransferPlatformPersonCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
