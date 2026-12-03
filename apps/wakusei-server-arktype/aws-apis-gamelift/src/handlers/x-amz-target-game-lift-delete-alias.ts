import { os } from '@orpc/server'
import { DeleteAliasInputSchema } from '../components'

export const postXAmzTargetGameLiftDeleteAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteAlias',
    description:
      '<p>Deletes an alias. This operation removes all record of the alias. Game clients attempting to access a server process using the deleted alias receive an error. To delete an alias, specify the alias ID to be deleted.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DeleteAliasInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
