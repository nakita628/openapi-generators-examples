import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphAgreementAcceptanceSchema } from '../components'

export const getAgreementAcceptances = os
  .route({
    method: 'GET',
    path: '/agreementAcceptances',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Get entities from agreementAcceptances',
  })
  .input(
    v.object({
      $search: v.optional(v.string()),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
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
    v.object({
      'agreementAcceptance-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
          ),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'agreementAcceptance-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAgreementAcceptancesAgreementAcceptanceId = os
  .route({
    method: 'PATCH',
    path: '/agreementAcceptances/{agreementAcceptance-id}',
    tags: ['agreementAcceptances.agreementAcceptance'],
    summary: 'Update entity in agreementAcceptances',
  })
  .input(v.object({ 'agreementAcceptance-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
