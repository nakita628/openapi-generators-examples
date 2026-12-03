import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

export const getActionUntagServerCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=UntagServerCertificate',
    description:
      '<p>Removes the specified tags from the IAM server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ServerCertificateName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeyTypeSchema).max(50),
      ),
      Action: z.literal('UntagServerCertificate'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagServerCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=UntagServerCertificate',
    description:
      '<p>Removes the specified tags from the IAM server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('UntagServerCertificate'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
