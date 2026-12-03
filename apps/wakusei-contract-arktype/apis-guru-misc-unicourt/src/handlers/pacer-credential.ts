import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPacerCredential = os.getPacerCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPacerCredential = os.putPacerCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPacerCredentialPacerUserId = os.getPacerCredentialPacerUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePacerCredentialPacerUserId = os.deletePacerCredentialPacerUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
