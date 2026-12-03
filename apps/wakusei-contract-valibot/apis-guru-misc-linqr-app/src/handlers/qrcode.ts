import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQrcode = os.postQrcode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeContact = os.postQrcodeContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeCrypto = os.postQrcodeCrypto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeEmail = os.postQrcodeEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeGeo = os.postQrcodeGeo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodePhone = os.postQrcodePhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeSms = os.postQrcodeSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeText = os.postQrcodeText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQrcodeWifi = os.postQrcodeWifi.handler(async ({ input }) => { throw new Error('Not implemented') })
