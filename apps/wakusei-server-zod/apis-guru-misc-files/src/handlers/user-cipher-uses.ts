import { os } from '@orpc/server'
import * as z from 'zod'
import { UserCipherUseEntitySchema } from '../components'

export const getUserCipherUses = os
  .route({
    method: 'GET',
    path: '/user_cipher_uses',
    tags: ['user_cipher_uses'],
    summary: 'List User Cipher Uses',
    description: 'List User Cipher Uses',
    successDescription: 'A list of UserCipherUses objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserCipherUseEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
