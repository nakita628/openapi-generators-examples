import { os } from '@orpc/server'
import * as z from 'zod'
import { ListStudiosOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceListStudios = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.ListStudios',
    description:
      'Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio.',
    successDescription: 'Success',
  })
  .input(z.object({ Marker: z.string().exactOptional() }))
  .output(ListStudiosOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
