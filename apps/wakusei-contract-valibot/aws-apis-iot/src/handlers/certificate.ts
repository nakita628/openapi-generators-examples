import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCertificateRegister = os.postCertificateRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCertificateRegisterNoCa = os.postCertificateRegisterNoCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
