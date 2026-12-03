import { os } from '@orpc/server'
import * as v from 'valibot'
import { ExpressionSchema, SelectResourceConfigResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceSelectResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
    description:
      '<p>Accepts a structured query language (SQL) <code>SELECT</code> command, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href="https://docs.aws.amazon.com/config/latest/developerguide/query-components.html"> <b>Query Components</b> </a> section in the <i>Config Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Expression: v.intersect([
        ExpressionSchema,
        v.pipe(v.any(), v.description('The SQL query <code>SELECT</code> command.')),
      ]),
    }),
  )
  .output(SelectResourceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
