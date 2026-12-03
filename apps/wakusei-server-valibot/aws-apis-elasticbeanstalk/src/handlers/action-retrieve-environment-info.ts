import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRetrieveEnvironmentInfo = os
  .route({
    method: 'GET',
    path: '/#Action=RetrieveEnvironmentInfo',
    description:
      '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      InfoType: v.picklist(['tail', 'bundle']),
      Action: v.literal('RetrieveEnvironmentInfo'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRetrieveEnvironmentInfo = os
  .route({
    method: 'POST',
    path: '/#Action=RetrieveEnvironmentInfo',
    description:
      '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('RetrieveEnvironmentInfo'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
