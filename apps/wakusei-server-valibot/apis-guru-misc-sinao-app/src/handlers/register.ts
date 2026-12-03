import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      email: v.pipe(v.string(), v.email()),
      password: v.string(),
      cgu: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      firstname: v.optional(v.string()),
      lastname: v.optional(v.string()),
      metadata: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.any()),
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
