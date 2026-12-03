import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasService = os.getDbaasService.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasServiceName = os.deleteDbaasServiceName.handler(async ({ input }) => { throw new Error('Not implemented') })
