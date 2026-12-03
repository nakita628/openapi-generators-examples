import { os } from '@orpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

export const getLicensee = os
  .route({
    method: 'GET',
    path: '/licensee',
    tags: ['Licensee'],
    summary: 'List Licensees',
    description: 'Return a list of all Licensees for the current Vendor',
    successDescription: 'Successful request',
  })
  .output(v.array(NetlicensingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicensee = os
  .route({
    method: 'POST',
    path: '/licensee',
    tags: ['Licensee'],
    summary: 'Create Licensee',
    description: 'Creates a new Licensee',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLicenseeLicenseeNumber = os
  .route({
    method: 'GET',
    path: '/licensee/{licenseeNumber}',
    tags: ['Licensee'],
    summary: 'Get Licensee',
    description: "Return a Licensee by 'licenseeNumber'",
    successDescription: 'Successful request',
  })
  .input(v.object({ licenseeNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseeLicenseeNumber = os
  .route({
    method: 'POST',
    path: '/licensee/{licenseeNumber}',
    tags: ['Licensee'],
    summary: 'Update Licensee',
    description: 'Sets the provided properties to a Licensee. Return an updated Licensee',
    successDescription: 'Successful request',
  })
  .input(v.object({ licenseeNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLicenseeLicenseeNumber = os
  .route({
    method: 'DELETE',
    path: '/licensee/{licenseeNumber}',
    tags: ['Licensee'],
    summary: 'Delete Licensee',
    description: "Delete a Licensee by 'number'",
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      licenseeNumber: v.string(),
      forceCascade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseeLicenseeNumberTransfer = os
  .route({
    method: 'POST',
    path: '/licensee/{licenseeNumber}/transfer',
    tags: ['Licensee'],
    summary: 'Transfer Licenses',
    description: 'Licenses transfer between Licensees',
    successDescription: 'Successful request',
  })
  .input(v.object({ licenseeNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseeLicenseeNumberValidate = os
  .route({
    method: 'POST',
    path: '/licensee/{licenseeNumber}/validate',
    tags: ['Licensee'],
    summary: 'Validate Licensee',
    description: 'Validates active Licenses of the Licensee',
    successDescription: 'Successful request',
  })
  .input(v.object({ licenseeNumber: v.string() }))
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
