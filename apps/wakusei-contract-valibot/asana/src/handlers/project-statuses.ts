import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectStatusesProjectStatusGid = os.getProjectStatusesProjectStatusGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectStatusesProjectStatusGid =
  os.deleteProjectStatusesProjectStatusGid.handler(async ({ input }) => { throw new Error('Not implemented') })
