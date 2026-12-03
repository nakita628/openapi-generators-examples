import { os } from '@orpc/server'
import { ValidateShopperIdRequestSchema, ValidateShopperIdResponseSchema } from '../components'

export const postValidateShopperId = os
  .route({
    method: 'POST',
    path: '/validateShopperId',
    tags: ['Utility'],
    summary: 'Validates shopper Id',
    description: 'Validates the shopperId.\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(ValidateShopperIdRequestSchema)
  .output(ValidateShopperIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
