import { os } from '@orpc/server'
import { CreateThesaurusRequestSchema, CreateThesaurusResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceCreateThesaurus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus',
    description:
      '<p>Creates a thesaurus for an index. The thesaurus contains a list of synonyms in Solr format.</p> <p>For an example of adding a thesaurus file to an index, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/index-synonyms-adding-thesaurus-file.html">Adding custom synonyms to an index</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateThesaurusRequestSchema)
  .output(CreateThesaurusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
