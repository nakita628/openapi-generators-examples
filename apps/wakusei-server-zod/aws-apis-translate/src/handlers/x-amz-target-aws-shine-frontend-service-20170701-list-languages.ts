import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DisplayLanguageCode: z
        .intersection(
          DisplayLanguageCodeSchema,
          z
            .any()
            .meta({
              description:
                'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLanguagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
