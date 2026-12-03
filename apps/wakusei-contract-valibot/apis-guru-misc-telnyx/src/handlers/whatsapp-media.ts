import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWhatsappMedia = os.postWhatsappMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWhatsappMediaWhatsappUserIdMediaId =
  os.getWhatsappMediaWhatsappUserIdMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWhatsappMediaWhatsappUserIdMediaId =
  os.deleteWhatsappMediaWhatsappUserIdMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
