import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListComponentBuildVersionsResponseSchema } from '../components'

export const postListComponentBuildVersions = os
  .route({
    method: 'POST',
    path: '/ListComponentBuildVersions',
    description:
      '<p>Returns the list of component build versions for the specified semantic version.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      componentVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The component version Amazon Resource Name (ARN) whose versions you want to list.',
        ),
    }),
  )
  .output(ListComponentBuildVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
