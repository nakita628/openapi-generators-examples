import { os } from '@orpc/server'
import {
  AuthenticationSessionRequestSchema,
  AuthenticationSessionResponseSchema,
} from '../components'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['Session authentication'],
    summary: 'Create a session token',
    description:
      'Creates a session token that is required to integrate [components](https://docs.adyen.com/platforms/components-overview).\n\nThe response contains encrypted session data. The front end then uses the session data to make the required server-side calls for the component.\n\nTo create a token, you must meet specific requirements. These requirements vary depending on the type of component. For more information, see the documentation for [Onboarding](https://docs.adyen.com/platforms/onboard-users/components) and [Platform Experience](https://docs.adyen.com/platforms/build-user-dashboards) components.\n\n',
    successDescription: 'Successful operation',
  })
  .input(AuthenticationSessionRequestSchema)
  .output(AuthenticationSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
