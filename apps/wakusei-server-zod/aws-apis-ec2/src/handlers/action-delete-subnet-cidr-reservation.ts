import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteSubnetCidrReservation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSubnetCidrReservation',
    description: 'Deletes a subnet CIDR reservation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubnetCidrReservationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteSubnetCidrReservation'),
      Version: z.literal('2016-11-15'),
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
  .input(
    z.object({
      Action: z.literal('DeleteSubnetCidrReservation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
