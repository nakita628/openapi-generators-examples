import { os } from '@orpc/server'
import { DescribeRecordInputSchema, DescribeRecordOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeRecord = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
    description:
      "<p>Gets information about the specified request operation.</p> <p>Use this operation after calling a request operation (for example, <a>ProvisionProduct</a>, <a>TerminateProvisionedProduct</a>, or <a>UpdateProvisionedProduct</a>). </p> <note> <p>If a provisioned product was transferred to a new owner using <a>UpdateProvisionedProductProperties</a>, the new owner will be able to describe all past records for that product. The previous owner will no longer be able to describe the records, but will be able to use <a>ListRecordHistory</a> to see the product's history from when he was the owner.</p> </note>",
    successDescription: 'Success',
  })
  .input(DescribeRecordInputSchema)
  .output(DescribeRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
