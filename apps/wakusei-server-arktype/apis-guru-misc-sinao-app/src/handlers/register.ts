import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      email: type('string.email'),
      password: type('string'),
      cgu: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'firstname?': type('string'),
      'lastname?': type('string'),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ).or('null'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
