import { os } from '@orpc/server'
import { DigitalWalletValidationSchema } from '../components'

export const postDigitalWalletsValidation = os
  .route({
    method: 'POST',
    path: '/digital-wallets/validation',
    tags: ['Payment Tokens'],
    summary: 'Validate a digital wallet session',
    description:
      '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to use when validating a digital wallet session.\n',
    successStatus: 201,
    successDescription: 'Digital wallet validation was made.',
  })
  .input(DigitalWalletValidationSchema)
  .output(DigitalWalletValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
