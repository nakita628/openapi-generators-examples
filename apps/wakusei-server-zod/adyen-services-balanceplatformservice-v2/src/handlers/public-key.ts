import { os } from '@orpc/server'
import * as z from 'zod'
import { PublicKeyResponseSchema } from '../components'

export const getPublicKey = os
  .route({
    method: 'GET',
    path: '/publicKey',
    tags: ['Manage card PIN'],
    summary: 'Get an RSA public key',
    description:
      'Get an [RSA](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) public key to encrypt or decrypt card data.\n\n You need the RSA public key to generate the `encryptedKey` required to:\n- [Change a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/change).\n- [Reveal a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/reveal).\n- [Reveal a PAN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/paymentInstruments/reveal).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ purpose: z.string().exactOptional(), format: z.string().exactOptional() }))
  .output(PublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
