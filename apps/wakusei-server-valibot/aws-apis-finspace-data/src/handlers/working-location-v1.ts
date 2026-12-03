import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetWorkingLocationResponseSchema } from '../components'

export const postWorkingLocationV1 = os
  .route({
    method: 'POST',
    path: '/workingLocationV1',
    description:
      'A temporary Amazon S3 location, where you can copy your files from a source location to stage or use as a scratch space in FinSpace notebook.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        locationType: v.pipe(
          v.picklist(['INGESTION', 'SAGEMAKER']),
          v.description(
            '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
          ),
        ),
      }),
    ),
  )
  .output(GetWorkingLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
