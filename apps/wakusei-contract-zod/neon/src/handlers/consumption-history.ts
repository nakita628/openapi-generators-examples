import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConsumptionHistoryAccount = os.getConsumptionHistoryAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumptionHistoryProjects = os.getConsumptionHistoryProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
