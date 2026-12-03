import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphAgreementAcceptanceSchema } from '../components'

export const getAgreementAcceptances = os
  .route({
    method: 'GET',
    path: '/agreementAcceptances',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Get entities from agreementAcceptances',
  })
  .input(
    type({
      '$search?': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
    type({
      'agreementAcceptance-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'agreementAcceptance-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'PATCH',
    path: '/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Update entity in agreementAcceptances',
  })
  .input(type({ 'agreementAcceptance-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
