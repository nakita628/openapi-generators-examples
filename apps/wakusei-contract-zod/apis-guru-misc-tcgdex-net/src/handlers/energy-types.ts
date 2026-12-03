import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnergyTypes = os.getEnergyTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnergyTypesEnergyType = os.getEnergyTypesEnergyType.handler(async ({ input }) => { throw new Error('Not implemented') })
