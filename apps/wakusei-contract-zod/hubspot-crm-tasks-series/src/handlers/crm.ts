import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCrmTaskSeries202609 = os.postCrmTaskSeries202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmTaskSeries202609TaskId = os.getCrmTaskSeries202609TaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCrmTaskSeries202609TaskId = os.deleteCrmTaskSeries202609TaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCrmTaskSeries202609TaskId = os.patchCrmTaskSeries202609TaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
