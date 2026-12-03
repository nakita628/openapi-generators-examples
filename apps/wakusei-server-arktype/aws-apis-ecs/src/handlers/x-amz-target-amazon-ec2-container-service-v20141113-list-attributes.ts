import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAttributesResponseSchema, StringSchema, TargetTypeSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAttributes',
    description:
      'Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, <code>ListAttributes</code> returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (<code>ecs.os-type=linux</code>). ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'cluster?': type(StringSchema).and(
        type('unknown').describe(
          'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
        ),
      ),
      targetType: type(TargetTypeSchema).and(
        type('unknown').describe('The type of the target to list attributes with.'),
      ),
      'attributeName?': type(StringSchema).and(
        type('unknown').describe('The name of the attribute to filter the results with. '),
      ),
      'attributeValue?': type(StringSchema).and(
        type('unknown').describe(
          'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
        ),
      ),
    }),
  )
  .output(ListAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
