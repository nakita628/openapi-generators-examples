import { os } from '@orpc/server'
import { DescribeAliasInputSchema, DescribeAliasOutputSchema } from '../components'

export const postXAmzTargetGameLiftDescribeAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeAlias',
    description:
      '<p>Retrieves properties for an alias. This operation returns all alias metadata and settings. To get an alias\'s target fleet ID only, use <code>ResolveAlias</code>. </p> <p>To get alias properties, specify the alias ID. If successful, the requested alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeAliasInputSchema)
  .output(DescribeAliasOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
