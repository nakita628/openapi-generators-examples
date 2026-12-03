import { os } from '@orpc/server'
import * as z from 'zod'
import { DevicePinnersSchema } from '../components'

export const getEnterprisesEnterpriseIdDevicePinners = os
  .route({
    method: 'GET',
    path: '/enterprises/{enterprise_id}/device_pinners',
    tags: ['Device pinners'],
    summary: 'List enterprise device pins',
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    successDescription: 'Returns a list of device pins for a given enterprise.',
  })
  .input(
    z.object({
      enterprise_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(DevicePinnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
