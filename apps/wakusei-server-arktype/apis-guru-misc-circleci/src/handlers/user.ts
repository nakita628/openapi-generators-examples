import { os } from '@orpc/server'

export const postUserHerokuKey = os
  .route({
    method: 'POST',
    path: '/user/heroku-key',
    description: 'Adds your Heroku API key to CircleCI, takes apikey as form param name.\n',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
