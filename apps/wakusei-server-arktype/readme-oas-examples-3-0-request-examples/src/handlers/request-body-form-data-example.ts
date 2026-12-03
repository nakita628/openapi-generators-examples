import { os } from '@orpc/server'
import { TokenSchema } from '../components'

export const postRequestBodyFormDataExample = os
  .route({
    method: 'POST',
    path: '/requestBody-form-data-example',
    summary: 'Demo handling of formData',
    successDescription: 'Valid Token',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
