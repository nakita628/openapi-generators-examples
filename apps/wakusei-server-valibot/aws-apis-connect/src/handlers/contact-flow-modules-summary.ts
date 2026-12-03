import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListContactFlowModulesResponseSchema } from '../components'

export const getContactFlowModulesSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/contact-flow-modules-summary/{InstanceId}',
    description:
      'Provides information about the flow modules for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      state: v.optional(v.picklist(['ACTIVE', 'ARCHIVED'])),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListContactFlowModulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
