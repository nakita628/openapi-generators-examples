import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSubnetCidrReservation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSubnetCidrReservation',
    description: 'Deletes a subnet CIDR reservation.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubnetCidrReservationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteSubnetCidrReservation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSubnetCidrReservation = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSubnetCidrReservation',
    description: 'Deletes a subnet CIDR reservation.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteSubnetCidrReservation'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
