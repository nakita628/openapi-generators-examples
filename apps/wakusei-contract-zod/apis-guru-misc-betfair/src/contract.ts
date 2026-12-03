import { oc } from '@orpc/contract'
import { AllRequestTypesExampleSchema } from './components'

export const contract = {
  postRequest: oc
    .route({
      method: 'POST',
      path: '/request',
      description: 'This is a socket protocol delimited by CRLF (not http)',
      successStatus: 201,
    })
    .input(AllRequestTypesExampleSchema),
}
