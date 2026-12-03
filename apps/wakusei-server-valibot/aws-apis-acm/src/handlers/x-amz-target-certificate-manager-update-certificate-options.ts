import { os } from '@orpc/server'
import { UpdateCertificateOptionsRequestSchema } from '../components'

export const postXAmzTargetCertificateManagerUpdateCertificateOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
    description:
      'Updates a certificate. Currently, you can use this function to specify whether to opt in to or out of recording your certificate in a certificate transparency log. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency"> Opting Out of Certificate Transparency Logging</a>. ',
    successDescription: 'Success',
  })
  .input(UpdateCertificateOptionsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
