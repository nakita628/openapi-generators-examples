import { os } from '@orpc/server'
import * as z from 'zod'

export const getHealthReady = os
  .route({
    method: 'GET',
    path: '/health/ready',
    tags: ['Service Health'],
    summary: 'Check Service Readiness',
    description:
      'Gets the combined health status of the service and all functionalities and dependencies.',
    successStatus: 204,
    successDescription: 'All functionalities are operating nominally',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthVendors = os
  .route({
    method: 'GET',
    path: '/health/vendors',
    tags: ['Service Health'],
    summary: 'Check Available Vendors',
    description: 'List the supported vendors and their current status.',
    successDescription: 'Successful',
  })
  .output(
    z
      .array(
        z
          .object({
            displayName: z
              .string()
              .meta({ description: 'Displayable name of the Vendor', examples: ['Tesla'] })
              .exactOptional(),
            status: z
              .enum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'])
              .meta({ description: 'Ready-state of the Vendor', examples: ['READY'] })
              .exactOptional(),
            vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
          })
          .meta({ description: 'Vendor status and metadata' }),
      )
      .meta({
        examples: [
          [
            { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
            { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
            { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
          ],
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
