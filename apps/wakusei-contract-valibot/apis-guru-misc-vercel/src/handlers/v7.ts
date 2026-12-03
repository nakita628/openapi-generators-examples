import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV7Certs = os.postV7Certs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV7Certs = os.putV7Certs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV7CertsId = os.getV7CertsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV7CertsId = os.deleteV7CertsId.handler(async ({ input }) => { throw new Error('Not implemented') })
