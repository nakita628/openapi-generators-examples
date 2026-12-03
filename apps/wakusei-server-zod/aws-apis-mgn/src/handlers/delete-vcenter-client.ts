import { os } from '@orpc/server'
import * as z from 'zod'

export const postDeleteVcenterClient = os
  .route({
    method: 'POST',
    path: '/DeleteVcenterClient',
    description: 'Deletes a given vCenter client by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      vcenterClientID: z
        .string()
        .regex(/^vcc-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'ID of resource to be deleted.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
