import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironmentsName = os.getEnvironmentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnvironmentsName = os.putEnvironmentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvironmentsName = os.deleteEnvironmentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEnvironmentsName = os.patchEnvironmentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironments = os.getEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
