import { oc } from '@orpc/contract'
import { TokenSchema } from './components'

export const contract = {
  postAnything: oc
    .route({
      method: 'POST',
      path: '/anything',
      summary: 'Demo handling of formData',
      successDescription: 'Valid Token',
    })
    .output(TokenSchema),
}
