import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaxes = os.getFaxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxes = os.postFaxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxesId = os.getFaxesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFaxesId = os.deleteFaxesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxesIdActionsRefresh = os.postFaxesIdActionsRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
