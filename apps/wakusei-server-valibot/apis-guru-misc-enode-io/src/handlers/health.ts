import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              displayName: v.pipe(
                v.string(),
                v.description('Displayable name of the Vendor'),
                v.metadata({ examples: ['Tesla'] }),
              ),
              status: v.pipe(
                v.picklist(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']),
                v.description('Ready-state of the Vendor'),
                v.metadata({ examples: ['READY'] }),
              ),
              vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
            }),
          ),
          v.description('Vendor status and metadata'),
        ),
      ),
      v.metadata({
        examples: [
          [
            { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
            { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
            { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
