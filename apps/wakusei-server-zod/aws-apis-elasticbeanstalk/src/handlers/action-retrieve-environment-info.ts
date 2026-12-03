import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRetrieveEnvironmentInfo = os
  .route({
    method: 'GET',
    path: '/#Action=RetrieveEnvironmentInfo',
    description:
      '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      InfoType: z.enum(['tail', 'bundle']),
      Action: z.literal('RetrieveEnvironmentInfo'),
      Version: z.literal('2010-12-01'),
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
    z.object({ Action: z.literal('RetrieveEnvironmentInfo'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
