import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLoginSso = os
  .route({ method: 'GET', path: '/login/sso', tags: ['Authentication'] })
  .input(
    type({
      'returnUrl?': type('string'),
      'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogin = os
  .route({ method: 'GET', path: '/login', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Authentication'], successStatus: 201 })
  .input(type({ 'returnUrl?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
