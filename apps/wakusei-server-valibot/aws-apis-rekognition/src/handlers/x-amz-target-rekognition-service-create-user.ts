import { os } from '@orpc/server'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceCreateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.CreateUser',
    description:
      '<p>Creates a new User within a collection specified by <code>CollectionId</code>. Takes <code>UserId</code> as a parameter, which is a user provided ID which should be unique within the collection. The provided <code>UserId</code> will alias the system generated UUID to make the <code>UserId</code> more user friendly. </p> <p>Uses a <code>ClientToken</code>, an idempotency token that ensures a call to <code>CreateUser</code> completes only once. If the value is not supplied, the AWS SDK generates an idempotency token for the requests. This prevents retries after a network error results from making multiple <code>CreateUser</code> calls. </p>',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
