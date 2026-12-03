import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProcessorApexProcessorTokenCreate =
  os.postProcessorApexProcessorTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorAuthGet = os.postProcessorAuthGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorBalanceGet = os.postProcessorBalanceGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorBankTransferCreate = os.postProcessorBankTransferCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorIdentityGet = os.postProcessorIdentityGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorSignalDecisionReport = os.postProcessorSignalDecisionReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorSignalEvaluate = os.postProcessorSignalEvaluate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorSignalReturnReport = os.postProcessorSignalReturnReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProcessorStripeBankAccountTokenCreate =
  os.postProcessorStripeBankAccountTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProcessorTokenCreate = os.postProcessorTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
