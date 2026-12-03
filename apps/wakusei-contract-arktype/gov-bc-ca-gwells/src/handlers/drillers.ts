import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDrillers = os.getDrillers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDrillersNames = os.getDrillersNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDrillersPersonGuidFiles = os.getDrillersPersonGuidFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
