import { os } from '@orpc/server'
import { CreateFaqRequestSchema, CreateFaqResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceCreateFaq = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.CreateFaq',
    description:
      '<p>Creates a set of frequently ask questions (FAQs) using a specified FAQ file stored in an Amazon S3 bucket.</p> <p>Adding FAQs to an index is an asynchronous operation.</p> <p>For an example of adding an FAQ to an index using Python and Java SDKs, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/in-creating-faq.html#using-faq-file">Using your FAQ file</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateFaqRequestSchema)
  .output(CreateFaqResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
