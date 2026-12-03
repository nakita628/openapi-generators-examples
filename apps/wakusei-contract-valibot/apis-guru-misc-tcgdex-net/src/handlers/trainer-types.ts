import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrainerTypes = os.getTrainerTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrainerTypesTrainerType = os.getTrainerTypesTrainerType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
