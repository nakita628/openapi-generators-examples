import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSimulationsAccountStatements = os.postSimulationsAccountStatements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsAccountTransfersAccountTransferIdComplete =
  os.postSimulationsAccountTransfersAccountTransferIdComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsAchTransfersAchTransferIdReturn =
  os.postSimulationsAchTransfersAchTransferIdReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsAchTransfersAchTransferIdSubmit =
  os.postSimulationsAchTransfersAchTransferIdSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCardAuthorizations = os.postSimulationsCardAuthorizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsCardDisputesCardDisputeIdAction =
  os.postSimulationsCardDisputesCardDisputeIdAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCardRefunds = os.postSimulationsCardRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsCardSettlements = os.postSimulationsCardSettlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsCheckDepositsCheckDepositIdReject =
  os.postSimulationsCheckDepositsCheckDepositIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCheckDepositsCheckDepositIdReturn =
  os.postSimulationsCheckDepositsCheckDepositIdReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCheckDepositsCheckDepositIdSubmit =
  os.postSimulationsCheckDepositsCheckDepositIdSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCheckTransfersCheckTransferIdDeposit =
  os.postSimulationsCheckTransfersCheckTransferIdDeposit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsCheckTransfersCheckTransferIdMail =
  os.postSimulationsCheckTransfersCheckTransferIdMail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsDigitalWalletTokenRequests =
  os.postSimulationsDigitalWalletTokenRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsDocuments = os.postSimulationsDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsInboundAchTransfers = os.postSimulationsInboundAchTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsInboundRealTimePaymentsTransfers =
  os.postSimulationsInboundRealTimePaymentsTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsInboundWireDrawdownRequests =
  os.postSimulationsInboundWireDrawdownRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsInboundWireTransfers = os.postSimulationsInboundWireTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSimulationsWireTransfersWireTransferIdReverse =
  os.postSimulationsWireTransfersWireTransferIdReverse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimulationsWireTransfersWireTransferIdSubmit =
  os.postSimulationsWireTransfersWireTransferIdSubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
