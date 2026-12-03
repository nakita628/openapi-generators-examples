import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisplayLanguageCodeSchema, ListLanguagesResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListLanguages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    description:
      'Provides a list of languages (RFC-5646 codes and names) that Amazon Translate supports.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DisplayLanguageCode?': type(DisplayLanguageCodeSchema).and(
        type('unknown').describe(
          'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
        ),
      ),
    }),
  )
  .output(ListLanguagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
