import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Description: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      HsmIpAddress: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      HsmPartitionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      HsmPartitionPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      HsmServerPublicCertificate: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateHsmConfiguration'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('CreateHsmConfiguration'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
