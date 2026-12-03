import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListTagsForResource = os
  .route({
    method: 'GET',
    path: '/#Action=ListTagsForResource',
    description:
      '<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      Action: v.literal('ListTagsForResource'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#Action=ListTagsForResource',
    description:
      '<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
