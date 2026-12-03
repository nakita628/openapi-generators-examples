import { os } from '@orpc/server'
import * as z from 'zod'

export const postQuittungCommit = os
  .route({
    method: 'POST',
    path: '/quittung/commit',
    tags: ['Strom-Quittung'],
    summary:
      'Finishs a collection of data and finalizes receipt. Use this method after collecting all data via quittung/prepare',
    description:
      'Uses collected fields or provided fields to create a final receipt (Strom-Quittung).\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .output(
    z
      .string()
      .meta({
        description:
          'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuittungCreate = os
  .route({
    method: 'POST',
    path: '/quittung/create',
    tags: ['Strom-Quittung'],
    summary: 'Create a receipt for an energy delivery (only valid in Germany).',
    description:
      'Creates a full featured receipt (Quittung) for an energy delivery as it appears on a charging session or similar events. Allows to embed receipt generation directly into external services.\n',
    successDescription: 'Success',
  })
  .input(z.object({ email: z.string().exactOptional() }))
  .output(
    z
      .string()
      .meta({
        description:
          "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuittungPrepare = os
  .route({
    method: 'POST',
    path: '/quittung/prepare',
    tags: ['Strom-Quittung'],
    summary: 'Allows to collect data with several requests (or a single) for a receipt.',
    description:
      'During the first call an account parameter will be returned within the result object. Any other parameter will be set inside the preperation. If account is put into body/request in following requests, the existing collection will be extended/updated with the provided body parameters/values.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .output(z.string().meta({ description: 'All collected values for an account (eq. session).' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuittungTse = os
  .route({
    method: 'POST',
    path: '/quittung/tse',
    tags: ['Strom-Quittung', 'TSE'],
    summary:
      'Retrieve TSE (Technische Sicherheitseinrichtung) Data for a given receipt (Strom-Quittung).',
    description:
      'Allows to retrieve all relevant data assiciated to a TSE service call. E.q. Input parameters, public key and signature.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .output(
    z.object({
      data: z.any().meta({ description: 'JSON object that got signed by TSE.' }).exactOptional(),
      publickey: z.string().meta({ description: 'Public Key of TSE' }).exactOptional(),
      raw: z
        .string()
        .meta({ description: 'Datastring of JSON Object as it got used to create signature.' })
        .exactOptional(),
      signature: z
        .string()
        .meta({
          description: 'Resulting signature by signing raw datastring using private key of TSE.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuittungTsedata = os
  .route({
    method: 'POST',
    path: '/quittung/tsedata',
    tags: ['Strom-Quittung', 'TSE'],
    summary:
      'Retrieve TSE (Technische Sicherheitseinrichtung) raw data  only for a given receipt (Strom-Quittung).',
    description: 'Allows to retrieve input string for a signing process.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuittungTsesignature = os
  .route({
    method: 'POST',
    path: '/quittung/tsesignature',
    tags: ['Strom-Quittung', 'TSE'],
    summary:
      'Retrieve TSE (Technische Sicherheitseinrichtung) Signature only for a given receipt (Strom-Quittung).',
    description: 'Allows to retrieve digital signature for a given receipt.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuittungZugferd = os
  .route({
    method: 'GET',
    path: '/quittung/zugferd',
    tags: ['Strom-Quittung', 'TSE'],
    summary: 'Retrieve Zugferd XML for a given receipt (Strom-Quittung).',
    description: 'Allows to retrieve XML of the zugferd invoice.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
