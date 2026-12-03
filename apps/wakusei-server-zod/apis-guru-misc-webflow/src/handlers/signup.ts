import { os } from '@orpc/server'
import { PostSignUpSchema, SignUpSchema } from '../components'

export const postSignup = os
  .route({ method: 'POST', path: '/signup', successDescription: '200 response' })
  .input(PostSignUpSchema)
  .output(SignUpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
