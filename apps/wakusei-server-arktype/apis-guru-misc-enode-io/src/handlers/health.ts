import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type(
      type({
        'displayName?': type('string').describe('Displayable name of the Vendor'),
        'status?': type("'READY' | 'ELEVATED_ERROR_RATE' | 'OUTAGE'").describe(
          'Ready-state of the Vendor',
        ),
        'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
      }).describe('Vendor status and metadata'),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
