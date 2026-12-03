import { os } from '@orpc/server'
import { UpdateAliasInputSchema, UpdateAliasOutputSchema } from '../components'

export const postXAmzTargetGameLiftUpdateAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.UpdateAlias',
    description:
      '<p>Updates properties for an alias. To update properties, specify the alias ID to be updated and provide the information to be changed. To reassign an alias to another fleet, provide an updated routing strategy. If successful, the updated alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(UpdateAliasInputSchema)
  .output(UpdateAliasOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
