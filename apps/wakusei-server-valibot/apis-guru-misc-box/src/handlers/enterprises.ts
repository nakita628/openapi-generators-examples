import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      enterprise_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
    }),
  )
  .output(DevicePinnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
