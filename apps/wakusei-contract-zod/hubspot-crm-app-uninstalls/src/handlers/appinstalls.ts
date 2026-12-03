import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteAppinstalls202609ExternalInstall =
  os.deleteAppinstalls202609ExternalInstall.handler(async ({ input }) => { throw new Error('Not implemented') })
