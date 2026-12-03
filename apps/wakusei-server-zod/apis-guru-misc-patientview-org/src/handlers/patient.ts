import { os } from '@orpc/server'
import * as z from 'zod'

export const getPatientUserIdBasic = os
  .route({
    method: 'GET',
    path: '/patient/{userId}/basic',
    tags: ['patient-controller'],
    summary: 'Get Basic Patient Information',
    description:
      'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
