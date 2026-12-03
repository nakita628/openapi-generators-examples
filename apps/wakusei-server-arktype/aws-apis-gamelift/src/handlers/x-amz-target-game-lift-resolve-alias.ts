import { os } from '@orpc/server'
import { ResolveAliasInputSchema, ResolveAliasOutputSchema } from '../components'

export const postXAmzTargetGameLiftResolveAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ResolveAlias',
    description:
      '<p>Retrieves the fleet ID that an alias is currently pointing to.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(ResolveAliasInputSchema)
  .output(ResolveAliasOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
