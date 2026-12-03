import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIncomeVerificationCreate = os.postIncomeVerificationCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncomeVerificationDocumentsDownload =
  os.postIncomeVerificationDocumentsDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIncomeVerificationPaystubsGet = os.postIncomeVerificationPaystubsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncomeVerificationPrecheck = os.postIncomeVerificationPrecheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIncomeVerificationTaxformsGet = os.postIncomeVerificationTaxformsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
