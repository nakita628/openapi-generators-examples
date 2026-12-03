import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateHsmConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=CreateHsmConfiguration',
    description:
      '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      HsmConfigurationIdentifier: z.string().max(2147483647),
      Description: z.string().max(2147483647),
      HsmIpAddress: z.string().max(2147483647),
      HsmPartitionName: z.string().max(2147483647),
      HsmPartitionPassword: z.string().max(2147483647),
      HsmServerPublicCertificate: z.string().max(2147483647),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateHsmConfiguration'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateHsmConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=CreateHsmConfiguration',
    description:
      '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateHsmConfiguration'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
