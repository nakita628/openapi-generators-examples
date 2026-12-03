import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMandates = os.getMandates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMandatesMandateId = os.getMandatesMandateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMandatesMandateId = os.patchMandatesMandateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMandatesMandateIdCancel = os.postMandatesMandateIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
