import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsInfo = os
  .route({
    method: 'POST',
    path: '/groups.info',
    tags: ['Groups'],
    summary: 'Retrieve a group',
    description:
      'Retrieve the details of a group by its unique identifier, including its name and member count.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the group.' }) }))
  .output(
    z.object({
      data: GroupSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
