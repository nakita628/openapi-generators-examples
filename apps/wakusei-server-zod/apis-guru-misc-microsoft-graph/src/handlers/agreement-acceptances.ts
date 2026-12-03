import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphAgreementAcceptanceSchema } from '../components'

export const getAgreementAcceptances = os
  .route({
    method: 'GET',
    path: '/agreementAcceptances',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Get entities from agreementAcceptances',
  })
  .input(
    z.object({
      $search: z.string().exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'agreementFileId',
                  'agreementId',
                  'deviceDisplayName',
                  'deviceId',
                  'deviceOSType',
                  'deviceOSVersion',
                  'expirationDateTime',
                  'recordedDateTime',
                  'state',
                  'userDisplayName',
                  'userEmail',
                  'userId',
                  'userPrincipalName',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgreementAcceptances = os
  .route({
    method: 'POST',
    path: '/agreementAcceptances',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Add new entity to agreementAcceptances',
    successStatus: 201,
  })
  .input(MicrosoftGraphAgreementAcceptanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'GET',
    path: '/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Get entity from agreementAcceptances by key',
  })
  .input(
    z.object({
      'agreementAcceptance-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'agreementFileId',
                  'agreementId',
                  'deviceDisplayName',
                  'deviceId',
                  'deviceOSType',
                  'deviceOSVersion',
                  'expirationDateTime',
                  'recordedDateTime',
                  'state',
                  'userDisplayName',
                  'userEmail',
                  'userId',
                  'userPrincipalName',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'DELETE',
    path: '/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Delete entity from agreementAcceptances',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'agreementAcceptance-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'PATCH',
    path: '/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Update entity in agreementAcceptances',
  })
  .input(z.object({ 'agreementAcceptance-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
