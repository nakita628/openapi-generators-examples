import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1GroupName = os.getV1beta1GroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1beta1Name = os.putV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ProjectNameEvents = os.getV1beta1ProjectNameEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1beta1ProjectNameEvents = os.deleteV1beta1ProjectNameEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ProjectNameEventsReport = os.postV1beta1ProjectNameEventsReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ProjectNameGroupStats = os.getV1beta1ProjectNameGroupStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
