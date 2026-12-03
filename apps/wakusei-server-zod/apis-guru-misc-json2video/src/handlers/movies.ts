import { os } from '@orpc/server'
import { MovieSchema } from '../components'

export const getMovies = os
  .route({
    method: 'GET',
    path: '/movies',
    summary: 'Get the status of your movies',
    description:
      'Get the status any of your movies by passing your project ID in the <code>project</code> query parameter. You can get your project ID from the response of the POST request.',
    successDescription: 'Ok',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMovies = os
  .route({
    method: 'POST',
    path: '/movies',
    summary: 'Create a new movie',
    description: 'Submit a new movie rendering job.',
    successDescription: 'Added',
  })
  .input(MovieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
