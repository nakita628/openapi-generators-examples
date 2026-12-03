import { os } from '@orpc/server'
import * as z from 'zod'

export const postRegister = os
  .route({
    method: 'POST',
    path: '/register',
    tags: ['hidden'],
    summary: 'Create an User',
    description:
      'Create a new `User` from the registration form. The user will be created without an application or access, there is nothing he can do without another step such as creating an application or inviting access',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      email: z.email(),
      password: z.string(),
      cgu: z.stringbool(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
      metadata: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
