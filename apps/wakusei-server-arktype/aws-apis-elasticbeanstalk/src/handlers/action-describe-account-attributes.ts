import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeAccountAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAccountAttributes',
    description:
      '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeAccountAttributes'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAccountAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAccountAttributes',
    description:
      '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeAccountAttributes'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
