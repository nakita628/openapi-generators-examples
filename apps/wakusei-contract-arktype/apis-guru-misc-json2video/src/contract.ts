import { oc } from '@orpc/contract'
import { MovieSchema } from './components'

export const contract = {
  getMovies: oc.route({
    method: 'GET',
    path: '/movies',
    summary: 'Get the status of your movies',
    description:
      'Get the status any of your movies by passing your project ID in the <code>project</code> query parameter. You can get your project ID from the response of the POST request.',
    successDescription: 'Ok',
  }),
  postMovies: oc
    .route({
      method: 'POST',
      path: '/movies',
      summary: 'Create a new movie',
      description: 'Submit a new movie rendering job.',
      successDescription: 'Added',
    })
    .input(MovieSchema),
}
