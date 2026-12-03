import { oc } from '@orpc/contract'
import { CreateWorkflowSchema, ResponseSchema } from './components'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      summary: 'Create a workflow',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(CreateWorkflowSchema)
    .output(ResponseSchema),
}
