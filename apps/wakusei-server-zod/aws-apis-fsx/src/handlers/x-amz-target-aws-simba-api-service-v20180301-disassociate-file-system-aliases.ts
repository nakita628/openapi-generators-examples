import { os } from '@orpc/server'
import {
  DisassociateFileSystemAliasesRequestSchema,
  DisassociateFileSystemAliasesResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases',
    description:
      '<p>Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with a 400 Bad Request. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a>.</p> <p>The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is disassociating with the file system.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateFileSystemAliasesRequestSchema)
  .output(DisassociateFileSystemAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
