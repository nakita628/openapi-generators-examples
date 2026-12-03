import { os } from '@orpc/server'
import * as v from 'valibot'
import { PartitionInstanceTypeSchema, UIntValueSchema } from '../components'

export const getActionUpdateScalingParameters = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateScalingParameters',
    description:
      'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DomainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
      ScalingParameters: v.pipe(
        v.partial(
          v.object({
            DesiredInstanceType: v.intersect([
              PartitionInstanceTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
                ),
              ),
            ]),
            DesiredReplicationCount: v.intersect([
              UIntValueSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of replicas you want to preconfigure for each index partition.',
                ),
              ),
            ]),
            DesiredPartitionCount: v.intersect([
              UIntValueSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The desired instance type and desired number of replicas of each index partition.',
        ),
      ),
      Action: v.literal('UpdateScalingParameters'),
      Version: v.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateScalingParameters = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateScalingParameters',
    description:
      'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('UpdateScalingParameters'), Version: v.literal('2013-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
