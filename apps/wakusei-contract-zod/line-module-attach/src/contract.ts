import { oc } from '@orpc/contract'
import { AttachModuleResponseSchema } from './components'

export const contract = {
  postModuleAuthV1Token: oc
    .route({
      method: 'POST',
      path: '/module/auth/v1/token',
      tags: ['line-module-attach'],
      description: 'Attach by operation of the module channel provider',
    })
    .output(AttachModuleResponseSchema),
}
