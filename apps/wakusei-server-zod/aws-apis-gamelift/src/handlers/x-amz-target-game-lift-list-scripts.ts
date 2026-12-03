import { os } from '@orpc/server'
import * as z from 'zod'
import { ListScriptsOutputSchema } from '../components'

export const postXAmzTargetGameLiftListScripts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListScripts',
    description:
      '<p>Retrieves script records for all Realtime scripts that are associated with the Amazon Web Services account in use. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
  .output(ListScriptsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
